const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

const prisma = new PrismaClient();

async function assignAdminPrivileges() {
  try {
    // Find the user "robs"
    const user = await prisma.user.findFirst({
      where: { email: 'robs@school.com' }
    });

    if (!user) {
      console.log('❌ User not found');
      return;
    }

    console.log('👤 Found user:', user.name, user.email);

    // Admin privileges
    const adminPrivileges = [
      "view_students", "add_student", "edit_student", "delete_student",
      "view_teachers", "add_teacher", "edit_teacher", "delete_teacher",
      "view_classes", "add_class", "edit_class", "delete_class",
      "view_streams", "add_stream", "edit_stream", "delete_stream",
      "view_attendance", "mark_attendance", "edit_attendance", "delete_attendance",
      "view_financial", "add_financial_record", "edit_financial_record", "delete_financial_record",
      "view_sponsorships", "manage_sponsorships", "approve_sponsorship", "assign_sponsorship",
      "view_reports", "generate_report", "view_weekly_reports", "manage_weekly_reports",
      "view_payments", "process_payment", "refund_payment",
      "view_messages", "send_message", "delete_message",
      "view_settings", "edit_settings",
      "view_analytics",
      "view_clinic_records", "add_clinic_record", "edit_clinic_record", "delete_clinic_records",
      "admin_panel"
    ];

    // Clear existing privileges
    await prisma.userPrivilege.deleteMany({
      where: { userId: user.id }
    });

    console.log('🗑️ Cleared existing privileges');

    // Assign new privileges
    for (const privilege of adminPrivileges) {
      await prisma.userPrivilege.create({
        data: {
          userId: user.id,
          privilege: privilege,
        }
      });
    }

    console.log(`✅ Assigned ${adminPrivileges.length} admin privileges to ${user.name}`);

    // Verify privileges
    const userWithPrivileges = await prisma.user.findUnique({
      where: { id: user.id },
      include: { privileges: true }
    });

    console.log(`🔑 User now has ${userWithPrivileges.privileges.length} privileges`);

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

assignAdminPrivileges();














