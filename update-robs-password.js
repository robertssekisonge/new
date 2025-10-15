const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
require('dotenv').config();

const prisma = new PrismaClient();

async function updatePassword() {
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

    // Hash the password user123
    const hashedPassword = await bcrypt.hash('user123', 10);
    
    // Update user password
    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword }
    });

    console.log('✅ Password updated to: user123');

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

updatePassword();














