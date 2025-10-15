const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function checkPayments() {
  try {
    console.log('🔍 Checking recent payment records...');
    const payments = await prisma.financialRecord.findMany({
      where: { type: 'payment', status: 'paid' },
      orderBy: { createdAt: 'desc' },
      take: 10
    });
    
    console.log('📊 Found', payments.length, 'payment records');
    payments.forEach((p, i) => {
      console.log(`${i+1}. Student: ${p.studentId}, Amount: ${p.amount}, Type: ${p.billingType}, Term: ${p.term || 'null'}, Year: ${p.year || 'null'}, Date: ${p.createdAt}`);
    });
    
    // Check if any payments have term/year
    const withTermYear = payments.filter(p => p.term && p.year);
    console.log('\n📈 Payments with term/year:', withTermYear.length);
    
    // Check current term/year values
    const currentYear = new Date().getFullYear();
    const currentTerm = 'Term 3';
    console.log('\n📅 Current term/year:', currentTerm, currentYear);
    
    // Check payments matching current term/year
    const matchingPayments = payments.filter(p => 
      String(p.term || '').toLowerCase() === String(currentTerm).toLowerCase() &&
      String(p.year || '') === String(currentYear)
    );
    console.log('\n✅ Payments matching current term/year:', matchingPayments.length);
    
    // Check all financial records for this student
    if (payments.length > 0) {
      const studentId = payments[0].studentId;
      console.log(`\n🔍 All financial records for student ${studentId}:`);
      const allRecords = await prisma.financialRecord.findMany({
        where: { studentId },
        orderBy: { createdAt: 'desc' }
      });
      
      allRecords.forEach((r, i) => {
        console.log(`${i+1}. Type: ${r.type}, Amount: ${r.amount}, Status: ${r.status}, Term: ${r.term || 'null'}, Year: ${r.year || 'null'}, BillingType: ${r.billingType}`);
      });
    }
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

checkPayments();









