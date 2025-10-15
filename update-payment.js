const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function updatePayment() {
  try {
    console.log('🔧 Updating existing payment record...');
    const result = await prisma.financialRecord.updateMany({
      where: { 
        studentId: '1', 
        type: 'payment', 
        status: 'paid' 
      },
      data: { 
        term: 'Term 3', 
        year: 2025 
      }
    });
    console.log('✅ Updated', result.count, 'payment records');
    
    // Verify the update
    const updatedPayments = await prisma.financialRecord.findMany({
      where: { 
        studentId: '1', 
        type: 'payment', 
        status: 'paid' 
      }
    });
    
    console.log('📊 Updated payment records:');
    updatedPayments.forEach((p, i) => {
      console.log(`${i+1}. Amount: ${p.amount}, Type: ${p.billingType}, Term: ${p.term}, Year: ${p.year}`);
    });
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

updatePayment();









