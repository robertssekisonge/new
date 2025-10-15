const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function testPayment() {
  try {
    console.log('🧪 Testing payment processing...');
    
    // First, let's check if we have any students
    const students = await prisma.student.findMany({ take: 1 });
    if (students.length === 0) {
      console.log('❌ No students found. Please add a student first.');
      return;
    }
    
    const student = students[0];
    console.log('👤 Using student:', student.name, '(ID:', student.id, ')');
    
    // Create a test payment
    const payment = await prisma.financialRecord.create({
      data: {
        studentId: student.id.toString(),
        type: 'payment',
        billingType: 'tution',
        billingAmount: 5000,
        amount: 5000,
        description: 'Test payment for tuition',
        date: new Date(),
        paymentDate: new Date(),
        paymentTime: new Date().toLocaleTimeString(),
        paymentMethod: 'cash',
        status: 'paid',
        receiptNumber: `TEST${Date.now()}`,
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
    
    // Now test the payment summary API logic
    console.log('\n🔍 Testing payment summary calculation...');
    
    const currentYear = 2025;
    const currentTerm = 'Term 3';
    
    // Get all financial records for this student
    const financialRecords = await prisma.financialRecord.findMany({
      where: { studentId: student.id.toString() }
    });
    
    console.log('📊 All financial records for student:', financialRecords.length);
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
    
    console.log('\n✅ Paid records matching current term/year:', paidRecords.length);
    const totalPaid = paidRecords.reduce((sum, r) => sum + Number(r.amount || 0), 0);
    console.log('💰 Total paid amount:', totalPaid);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

testPayment();









