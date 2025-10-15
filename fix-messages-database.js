#!/usr/bin/env node

/**
 * Fix Messages Database Schema
 * 
 * This script adds the missing fields to the Message table to fix the messaging system.
 * The messaging system was failing because the backend was trying to save fields that
 * didn't exist in the database schema.
 */

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function fixMessagesDatabase() {
  console.log('🔧 Fixing Messages Database Schema...');
  
  try {
    // Check if the fields already exist
    const tableInfo = await prisma.$queryRaw`
      SELECT column_name, data_type, is_nullable, column_default
      FROM information_schema.columns 
      WHERE table_name = 'Message' 
      AND column_name IN ('priority', 'isPinned', 'studentId')
      ORDER BY column_name;
    `;
    
    console.log('📊 Current Message table fields:', tableInfo);
    
    // Add missing fields if they don't exist
    const fieldsToAdd = [
      {
        name: 'priority',
        type: 'TEXT',
        defaultValue: "'normal'",
        nullable: false
      },
      {
        name: 'isPinned',
        type: 'BOOLEAN',
        defaultValue: 'false',
        nullable: false
      },
      {
        name: 'studentId',
        type: 'TEXT',
        defaultValue: null,
        nullable: true
      }
    ];
    
    for (const field of fieldsToAdd) {
      const exists = tableInfo.some(col => col.column_name === field.name);
      
      if (!exists) {
        console.log(`➕ Adding field: ${field.name}`);
        
        let alterQuery = `ALTER TABLE "Message" ADD COLUMN "${field.name}" ${field.type}`;
        
        if (field.defaultValue !== null) {
          alterQuery += ` DEFAULT ${field.defaultValue}`;
        }
        
        if (field.nullable) {
          alterQuery += ' NULL';
        } else {
          alterQuery += ' NOT NULL';
        }
        
        await prisma.$executeRawUnsafe(alterQuery);
        console.log(`✅ Added field: ${field.name}`);
      } else {
        console.log(`ℹ️  Field already exists: ${field.name}`);
      }
    }
    
    // Update existing messages to have default values
    console.log('🔄 Updating existing messages with default values...');
    
    const updateResult = await prisma.$executeRaw`
      UPDATE "Message" 
      SET "priority" = 'normal' 
      WHERE "priority" IS NULL;
    `;
    
    console.log(`✅ Updated ${updateResult} messages with default priority`);
    
    const updatePinnedResult = await prisma.$executeRaw`
      UPDATE "Message" 
      SET "isPinned" = false 
      WHERE "isPinned" IS NULL;
    `;
    
    console.log(`✅ Updated ${updatePinnedResult} messages with default isPinned`);
    
    // Verify the fix
    const finalTableInfo = await prisma.$queryRaw`
      SELECT column_name, data_type, is_nullable, column_default
      FROM information_schema.columns 
      WHERE table_name = 'Message' 
      ORDER BY column_name;
    `;
    
    console.log('📊 Final Message table structure:');
    finalTableInfo.forEach(col => {
      console.log(`  - ${col.column_name}: ${col.data_type} ${col.is_nullable === 'YES' ? 'NULL' : 'NOT NULL'} ${col.column_default ? `DEFAULT ${col.column_default}` : ''}`);
    });
    
    // Test message creation
    console.log('🧪 Testing message creation...');
    
    const testMessage = await prisma.message.create({
      data: {
        senderId: 1,
        receiverId: 2,
        title: 'Test Message - Database Fix',
        content: 'This is a test message to verify the database schema fix is working.',
        type: 'GENERAL',
        priority: 'normal',
        isPinned: false,
        studentId: null
      }
    });
    
    console.log('✅ Test message created successfully:', testMessage.id);
    
    // Clean up test message
    await prisma.message.delete({
      where: { id: testMessage.id }
    });
    
    console.log('🧹 Test message cleaned up');
    
    console.log('🎉 Messages database schema fix completed successfully!');
    console.log('');
    console.log('📋 Summary:');
    console.log('  ✅ Added priority field (TEXT, default: "normal")');
    console.log('  ✅ Added isPinned field (BOOLEAN, default: false)');
    console.log('  ✅ Added studentId field (TEXT, nullable)');
    console.log('  ✅ Updated existing messages with default values');
    console.log('  ✅ Verified message creation works');
    console.log('');
    console.log('🚀 The messaging system should now work properly!');
    
  } catch (error) {
    console.error('❌ Error fixing messages database:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

// Run the fix
if (require.main === module) {
  fixMessagesDatabase()
    .then(() => {
      console.log('✅ Database fix completed successfully');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Database fix failed:', error);
      process.exit(1);
    });
}

module.exports = { fixMessagesDatabase };
