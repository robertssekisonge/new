-- Add missing fields to Message table
-- This migration adds priority, isPinned, and studentId fields to support the messaging system

-- Add priority field with default value
ALTER TABLE "Message" ADD COLUMN IF NOT EXISTS "priority" TEXT DEFAULT 'normal';

-- Add isPinned field with default value
ALTER TABLE "Message" ADD COLUMN IF NOT EXISTS "isPinned" BOOLEAN DEFAULT false;

-- Add studentId field (nullable)
ALTER TABLE "Message" ADD COLUMN IF NOT EXISTS "studentId" TEXT;

-- Update existing messages to have default values
UPDATE "Message" SET "priority" = 'normal' WHERE "priority" IS NULL;
UPDATE "Message" SET "isPinned" = false WHERE "isPinned" IS NULL;
