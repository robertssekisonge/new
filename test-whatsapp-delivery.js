const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

const prisma = new PrismaClient();

async function testWhatsAppDelivery() {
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

    // Test phone number (replace with actual WhatsApp number)
    const testPhoneNumber = '+256700123456'; // Replace with actual number
    const testPassword = 'test123';

    const message = `🔐 SUKROP ACADEMY Password Reset

Hello ${user.name},

Your password has been reset successfully.

🔑 New Password: ${testPassword}

📱 Please login immediately with this password.
🛡️ For security, change your password after login.

🌐 Login URL: http://localhost:5173/login

Best regards,
SUKROP ACADEMY Administration`;

    const whatsappUrl = `https://wa.me/${testPhoneNumber.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
    
    console.log('\n📱 WhatsApp Test Results:');
    console.log('📞 Phone Number:', testPhoneNumber);
    console.log('🔗 WhatsApp URL:', whatsappUrl);
    console.log('📝 Message Length:', message.length, 'characters');
    console.log('\n✅ WhatsApp delivery test completed!');
    console.log('💡 To test: Open the URL in a browser to see WhatsApp Web');
    
    // Save the message to a file for reference
    const fs = require('fs');
    const path = require('path');
    
    const testDir = path.join(__dirname, 'whatsapp-tests');
    if (!fs.existsSync(testDir)) {
      fs.mkdirSync(testDir, { recursive: true });
    }
    
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `whatsapp-test-${timestamp}.txt`;
    const filepath = path.join(testDir, filename);
    
    const testContent = `WhatsApp Delivery Test - ${new Date().toLocaleString()}

Phone Number: ${testPhoneNumber}
User: ${user.name} (${user.email})
Password: ${testPassword}

WhatsApp URL:
${whatsappUrl}

Message:
${message}

Instructions:
1. Copy the WhatsApp URL above
2. Open it in a browser
3. WhatsApp Web should open with the message pre-filled
4. Send the message to test delivery

Status: ✅ Test completed successfully
`;
    
    fs.writeFileSync(filepath, testContent);
    console.log('📁 Test details saved to:', filepath);

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

testWhatsAppDelivery();














