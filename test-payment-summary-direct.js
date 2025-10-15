const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function testPaymentSummaryDirect() {
  try {
    console.log('🧪 Testing payment summary calculation directly...');
    
    const studentId = '1';
    const currentYear = 2025;
    const currentTerm = 'Term 3';
    
    // Get financial records (same query as API)
    const financialRecords = await prisma.financialRecord.findMany({
      where: { studentId },
      orderBy: { createdAt: 'desc' }
    });
    
    console.log('📊 Financial records from DB:');
    financialRecords.forEach((r, i) => {
      console.log(`${i+1}. Type: ${r.type}, Amount: ${r.amount}, Term: ${r.term}, Year: ${r.year}, Status: ${r.status}`);
    });
    
    // Filter by term and year (same logic as API)
    const paidRecords = financialRecords.filter(r => 
      (r.type === 'payment' || r.type === 'sponsorship') && 
      r.status === 'paid' &&
      String(r.term || '').toLowerCase() === String(currentTerm).toLowerCase() &&
      String(r.year || '') === String(currentYear)
    );
    
    console.log('\n🔍 Filtering Analysis:');
    console.log('- Current term:', currentTerm);
    console.log('- Current year:', currentYear);
    console.log('- Total financial records:', financialRecords.length);
    console.log('- Paid records matching term/year:', paidRecords.length);
    
    if (paidRecords.length > 0) {
      const totalPaid = paidRecords.reduce((sum, r) => sum + Number(r.amount || 0), 0);
      console.log('- Total paid amount:', totalPaid);
      
      paidRecords.forEach((r, i) => {
        console.log(`  ${i+1}. ${r.billingType}: ${r.amount} (Term: ${r.term}, Year: ${r.year})`);
      });
    } else {
      console.log('- No paid records found matching current term/year');
      
      // Debug why records are not matching
      console.log('\n🔍 Debug why records are not matching:');
      financialRecords.forEach((r, i) => {
        if (r.type === 'payment' || r.type === 'sponsorship') {
          console.log(`Record ${i+1}:`);
          console.log(`  - Type: ${r.type} (should be payment or sponsorship)`);
          console.log(`  - Status: ${r.status} (should be paid)`);
          console.log(`  - Term: "${r.term}" (should match "${currentTerm}")`);
          console.log(`  - Year: "${r.year}" (should match "${currentYear}")`);
          console.log(`  - Term match: ${String(r.term || '').toLowerCase() === String(currentTerm).toLowerCase()}`);
          console.log(`  - Year match: ${String(r.year || '') === String(currentYear)}`);
          console.log(`  - Overall match: ${(r.type === 'payment' || r.type === 'sponsorship') && r.status === 'paid' && String(r.term || '').toLowerCase() === String(currentTerm).toLowerCase() && String(r.year || '') === String(currentYear)}`);
        }
      });
    }
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

testPaymentSummaryDirect();









