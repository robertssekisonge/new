const fetch = require('node-fetch');

async function testAPI() {
  try {
    console.log('🧪 Testing payment summary API...');
    
    const response = await fetch('http://localhost:5000/api/payments/summary/1');
    const data = await response.json();
    
    console.log('📊 API Response:');
    console.log(JSON.stringify(data, null, 2));
    
    console.log('\n🔍 Analysis:');
    console.log('- Total Paid:', data.totalPaid);
    console.log('- Total Fees Required:', data.totalFeesRequired);
    console.log('- Balance:', data.balance);
    console.log('- Payment Breakdown Length:', data.paymentBreakdown?.length || 0);
    console.log('- Financial Records Length:', data.financialRecords?.length || 0);
    
    if (data.financialRecords && data.financialRecords.length > 0) {
      console.log('\n📋 Financial Records:');
      data.financialRecords.forEach((r, i) => {
        console.log(`${i+1}. Type: ${r.type}, Amount: ${r.amount}, Term: ${r.term}, Year: ${r.year}, Status: ${r.status}`);
      });
    }
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

testAPI();









