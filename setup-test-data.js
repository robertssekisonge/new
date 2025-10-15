const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function setupTestData() {
  try {
    console.log('🔧 Setting up test data...');
    
    // Create a test student
    const student = await prisma.student.create({
      data: {
        name: 'Test Student',
        accessNumber: 'TEST001',
        class: 'P.1',
        stream: 'A',
        gender: 'Male',
        dateOfBirth: '2010-01-01',
        age: 15,
        parentName: 'Test Parent',
        parentPhone: '1234567890',
        parentEmail: 'test@example.com',
        address: 'Test Address',
        status: 'active',
        admittedBy: 'admin',
        residenceType: 'Day'
      }
    });
    
    console.log('✅ Test student created:', student.name, '(ID:', student.id, ')');
    
    // Create a test payment with term and year
    const payment = await prisma.financialRecord.create({
      data: {
        studentId: student.id.toString(),
        type: 'payment',
        billingType: 'tution',
        billingAmount: 10000,
        amount: 10000,
        description: 'Test payment for tuition - Term 3 2025',
        date: new Date(),
        paymentDate: new Date(),
        paymentTime: new Date().toLocaleTimeString(),
        paymentMethod: 'cash',
        status: 'paid',
        receiptNumber: `RC${Date.now()}`,
        balance: 0,
        term: 'Term 3',
        year: 2025
      }
    });
    
    console.log('✅ Test payment created:', {
      id: payment.id,
      studentId: payment.studentId,
      amount: payment.amount,
      billingType: payment.billingType,
      term: payment.term,
      year: payment.year
    });
    
    // Test the payment summary calculation
    console.log('\n🔍 Testing payment summary calculation...');
    
    const currentYear = 2025;
    const currentTerm = 'Term 3';
    
    const financialRecords = await prisma.financialRecord.findMany({
      where: { studentId: student.id.toString() }
    });
    
    console.log('📊 All financial records for student:', financialRecords.length);
    
    const paidRecords = financialRecords.filter(r => 
      (r.type === 'payment' || r.type === 'sponsorship') && 
      r.status === 'paid' &&
      String(r.term || '').toLowerCase() === String(currentTerm).toLowerCase() &&
      String(r.year || '') === String(currentYear)
    );
    
    console.log('✅ Paid records matching current term/year:', paidRecords.length);
    const totalPaid = paidRecords.reduce((sum, r) => sum + Number(r.amount || 0), 0);
    console.log('💰 Total paid amount:', totalPaid);
    
    console.log('\n🎉 Test data setup complete!');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

setupTestData();
