const { PrismaClient } = require('@prisma/client');
const MockEmailService = require('./mock-email-service');
require('dotenv').config();

const prisma = new PrismaClient();
const mockEmail = new MockEmailService();

async function sendCredentialsWithMock() {
  try {
    // Find the user "robs"
    const user = await prisma.user.findFirst({
      where: { email: 'robs@school.com' }
    });

    if (!user) {
      console.log('❌ User not found');
      return;
    }

    console.log('👤 Found user:', user.name, user.email);
    console.log('📧 Personal email:', user.personalEmail);

    // Create email content
    const loginUrl = 'http://localhost:5173/login';
    const html = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333; margin-bottom: 20px;">Welcome to SUKROP ACADEMY!</h2>
        
        <p>Hello ${user.name},</p>
        
        <p>Your account has been created with <strong>ADMIN</strong> privileges.</p>
        
        <div style="background: #f8f9fa; border: 1px solid #dee2e6; border-radius: 8px; padding: 20px; margin: 20px 0;">
          <h3 style="margin-top: 0; color: #495057;">Your Login Credentials:</h3>
          <p><strong>Email:</strong> ${user.email}</p>
          <p><strong>Password:</strong> user123</p>
          <p><strong>Login URL:</strong> <a href="${loginUrl}">${loginUrl}</a></p>
        </div>
        
        <div style="background: #fff3cd; border: 1px solid #ffeaa7; border-radius: 8px; padding: 15px; margin: 20px 0;">
          <p style="margin: 0; color: #856404;"><strong>Important:</strong> You will be required to change this password on your first login for security purposes.</p>
        </div>
        
        <p>If you have any questions or need assistance, please contact the school administrator.</p>
        
        <hr style="border: none; border-top: 1px solid #dee2e6; margin: 30px 0;">
        
        <p style="color: #6c757d; font-size: 12px; margin: 0;">
          This email was sent from SUKROP ACADEMY School Management System.<br>
          If you did not expect this email, please contact the administrator immediately.
        </p>
      </div>
    `;

    // Send email using mock service
    const mailOptions = {
      from: 'noreply@sukropacademy.ac.ug',
      to: user.personalEmail || user.email,
      subject: 'Your SUKROP ACADEMY Login Credentials',
      html: html
    };

    await mockEmail.sendMail(mailOptions);
    
    console.log('\n✅ Login credentials sent successfully!');
    console.log('📧 Email sent to:', user.personalEmail || user.email);
    console.log('🔑 Password: user123');
    console.log('🌐 Login URL:', loginUrl);

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

sendCredentialsWithMock();














