const http = require('http');

function testRobertPayment() {
  console.log('🧪 Testing payment summary for Robert Ssekisonge (ID: 2)...');
  
  const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/payments/summary/2',
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-cache'
    }
  };
  
  const req = http.request(options, (res) => {
    let data = '';
    
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      try {
        const response = JSON.parse(data);
        console.log('📊 Payment Summary for Robert Ssekisonge:');
        console.log(JSON.stringify(response, null, 2));
        
        console.log('\n🔍 Analysis:');
        console.log('- Total Paid:', response.totalPaid);
        console.log('- Total Fees Required:', response.totalFeesRequired);
        console.log('- Balance:', response.balance);
        console.log('- Payment Breakdown Length:', response.paymentBreakdown?.length || 0);
        console.log('- Financial Records Length:', response.financialRecords?.length || 0);
        
        if (response.financialRecords && response.financialRecords.length > 0) {
          console.log('\n📋 Financial Records:');
          response.financialRecords.forEach((r, i) => {
            console.log(`${i+1}. Type: ${r.type}, Amount: ${r.amount}, Term: ${r.term}, Year: ${r.year}, Status: ${r.status}, BillingType: ${r.billingType}`);
          });
        }
        
        if (response.paymentBreakdown && response.paymentBreakdown.length > 0) {
          console.log('\n💰 Payment Breakdown:');
          response.paymentBreakdown.forEach((pb, i) => {
            console.log(`${i+1}. ${pb.billingType}: Required=${pb.required}, Paid=${pb.paid}, Remaining=${pb.remaining}`);
          });
        }
        
      } catch (error) {
        console.error('❌ Error parsing response:', error.message);
        console.log('Raw response:', data);
      }
    });
  });
  
  req.on('error', (error) => {
    console.error('❌ Request error:', error.message);
  });
  
  req.end();
}

testRobertPayment();









