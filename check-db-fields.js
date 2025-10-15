const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function checkFields() {
  try {
    console.log('🔍 Checking database fields...');
    
    // Get the financial record directly from database
    const record = await prisma.financialRecord.findFirst({
      where: { id: 1 }
    });
    
    console.log('📊 Financial Record from DB:');
    console.log(JSON.stringify(record, null, 2));
    
    // Check if term and year fields exist
    console.log('\n🔍 Field Analysis:');
    console.log('- Has term field:', 'term' in record);
    console.log('- Has year field:', 'year' in record);
    console.log('- Term value:', record?.term);
    console.log('- Year value:', record?.year);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

checkFields();









