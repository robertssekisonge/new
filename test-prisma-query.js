const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function testPrismaQuery() {
  try {
    console.log('🧪 Testing Prisma query with explicit field selection...');
    
    // Test 1: Query without explicit select (should return all fields)
    console.log('\n📊 Test 1: Query without explicit select');
    const records1 = await prisma.financialRecord.findMany({
      where: { studentId: '1' },
      take: 1
    });
    
    console.log('Fields returned:', Object.keys(records1[0] || {}));
    console.log('Has term field:', 'term' in (records1[0] || {}));
    console.log('Has year field:', 'year' in (records1[0] || {}));
    console.log('Term value:', records1[0]?.term);
    console.log('Year value:', records1[0]?.year);
    
    // Test 2: Query with explicit select
    console.log('\n📊 Test 2: Query with explicit select');
    const records2 = await prisma.financialRecord.findMany({
      where: { studentId: '1' },
      select: {
        id: true,
        studentId: true,
        type: true,
        billingType: true,
        amount: true,
        status: true,
        term: true,
        year: true
      },
      take: 1
    });
    
    console.log('Fields returned:', Object.keys(records2[0] || {}));
    console.log('Term value:', records2[0]?.term);
    console.log('Year value:', records2[0]?.year);
    
    // Test 3: Raw SQL query
    console.log('\n📊 Test 3: Raw SQL query');
    const rawResult = await prisma.$queryRaw`SELECT id, studentId, type, billingType, amount, status, term, year FROM "FinancialRecord" WHERE "studentId" = '1' LIMIT 1`;
    console.log('Raw SQL result:', rawResult);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

testPrismaQuery();









