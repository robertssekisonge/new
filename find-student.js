const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function findStudent() {
  try {
    console.log('🔍 Looking for student with access number AA01...');
    
    const student = await prisma.student.findFirst({
      where: { accessNumber: 'AA01' }
    });
    
    if (student) {
      console.log('✅ Found student:', {
        id: student.id,
        name: student.name,
        accessNumber: student.accessNumber,
        class: student.class
      });
      
      // Check if there are any financial records for this student
      const records = await prisma.financialRecord.findMany({
        where: { studentId: student.id.toString() },
        orderBy: { createdAt: 'desc' }
      });
      
      console.log('📊 Financial records for this student:', records.length);
      records.forEach((r, i) => {
        console.log(`${i+1}. Type: ${r.type}, Amount: ${r.amount}, Term: ${r.term}, Year: ${r.year}, Status: ${r.status}, BillingType: ${r.billingType}`);
      });
      
    } else {
      console.log('❌ Student with access number AA01 not found');
      
      // List all students to see what's available
      const allStudents = await prisma.student.findMany({
        take: 10,
        select: { id: true, name: true, accessNumber: true, class: true }
      });
      
      console.log('📋 Available students:');
      allStudents.forEach((s, i) => {
        console.log(`${i+1}. ID: ${s.id}, Name: ${s.name}, Access: ${s.accessNumber}, Class: ${s.class}`);
      });
    }
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

findStudent();









