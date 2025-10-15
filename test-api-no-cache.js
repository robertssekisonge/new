const http = require('http');

function testAPINoCache() {
  console.log('🧪 Testing payment summary API (no cache)...');
  
  const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/payments/summary/1?nocache=true',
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
        console.log('📊 API Response (no cache):');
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
        
        // Check if the payment is being filtered correctly
        if (response.financialRecords && response.financialRecords.length > 0) {
          const payment = response.financialRecords[0];
          const currentYear = 2025;
          const currentTerm = 'Term 3';
          
          console.log('\n🔍 Filtering Analysis:');
          console.log('- Payment term:', payment.term);
          console.log('- Payment year:', payment.year);
          console.log('- Current term:', currentTerm);
          console.log('- Current year:', currentYear);
          console.log('- Term match:', String(payment.term || '').toLowerCase() === String(currentTerm).toLowerCase());
          console.log('- Year match:', String(payment.year || '') === String(currentYear));
          console.log('- Should be included:', 
            (payment.type === 'payment' || payment.type === 'sponsorship') && 
            payment.status === 'paid' &&
            String(payment.term || '').toLowerCase() === String(currentTerm).toLowerCase() &&
            String(payment.year || '') === String(currentYear)
          );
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

testAPINoCache();









