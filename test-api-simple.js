const http = require('http');

function testAPI() {
  console.log('🧪 Testing payment summary API...');
  
  const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/payments/summary/1',
    method: 'GET',
    headers: {
      'Content-Type': 'application/json'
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
        console.log('📊 API Response:');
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
            console.log(`${i+1}. Type: ${r.type}, Amount: ${r.amount}, Term: ${r.term}, Year: ${r.year}, Status: ${r.status}`);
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

testAPI();









