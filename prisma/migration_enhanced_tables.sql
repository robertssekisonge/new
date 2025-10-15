-- Migration script to add enhanced tables for photos, conduct notes, and resources
-- Run this in your PostgreSQL database

-- 1. Create StudentPhoto table
CREATE TABLE "StudentPhoto" (
    "id" SERIAL PRIMARY KEY,
    "studentId" VARCHAR(255) NOT NULL,
    "photoType" VARCHAR(50) NOT NULL, -- 'profile', 'family', 'passport', 'document'
    "fileName" VARCHAR(255) NOT NULL,
    "filePath" VARCHAR(500) NOT NULL,
    "fileSize" INTEGER NOT NULL,
    "mimeType" VARCHAR(100) NOT NULL,
    "uploadedBy" VARCHAR(255) NOT NULL,
    "uploadedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for StudentPhoto
CREATE INDEX "StudentPhoto_studentId_idx" ON "StudentPhoto"("studentId");
CREATE INDEX "StudentPhoto_photoType_idx" ON "StudentPhoto"("photoType");

-- 2. Create ConductNote table
CREATE TABLE "ConductNote" (
    "id" SERIAL PRIMARY KEY,
    "studentId" VARCHAR(255) NOT NULL,
    "studentName" VARCHAR(255) NOT NULL,
    "className" VARCHAR(100) NOT NULL,
    "streamName" VARCHAR(100) NOT NULL,
    "noteType" VARCHAR(50) NOT NULL, -- 'positive', 'negative', 'warning', 'achievement'
    "title" VARCHAR(255) NOT NULL,
    "description" TEXT NOT NULL,
    "severity" VARCHAR(20) NOT NULL, -- 'low', 'medium', 'high'
    "teacherId" VARCHAR(255) NOT NULL,
    "teacherName" VARCHAR(255) NOT NULL,
    "date" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "isActive" BOOLEAN DEFAULT true,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for ConductNote
CREATE INDEX "ConductNote_studentId_idx" ON "ConductNote"("studentId");
CREATE INDEX "ConductNote_noteType_idx" ON "ConductNote"("noteType");
CREATE INDEX "ConductNote_date_idx" ON "ConductNote"("date");

-- 3. Create ResourceFile table (enhanced version of Resource)
CREATE TABLE "ResourceFile" (
    "id" SERIAL PRIMARY KEY,
    "title" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "fileName" VARCHAR(255) NOT NULL,
    "filePath" VARCHAR(500) NOT NULL,
    "fileSize" INTEGER NOT NULL,
    "mimeType" VARCHAR(100) NOT NULL,
    "fileType" VARCHAR(50) NOT NULL, -- 'image', 'document', 'video', 'audio'
    "category" VARCHAR(50) NOT NULL, -- 'academic', 'administrative', 'student', 'teacher'
    "classIds" TEXT, -- JSON array of class IDs
    "uploadedBy" VARCHAR(255) NOT NULL,
    "uploadedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "isPublic" BOOLEAN DEFAULT false,
    "downloadCount" INTEGER DEFAULT 0,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for ResourceFile
CREATE INDEX "ResourceFile_fileType_idx" ON "ResourceFile"("fileType");
CREATE INDEX "ResourceFile_category_idx" ON "ResourceFile"("category");
CREATE INDEX "ResourceFile_uploadedBy_idx" ON "ResourceFile"("uploadedBy");

-- 4. Create StudentDocument table
CREATE TABLE "StudentDocument" (
    "id" SERIAL PRIMARY KEY,
    "studentId" VARCHAR(255) NOT NULL,
    "studentName" VARCHAR(255) NOT NULL,
    "documentType" VARCHAR(50) NOT NULL, -- 'birth_certificate', 'report_card', 'medical', 'other'
    "fileName" VARCHAR(255) NOT NULL,
    "filePath" VARCHAR(500) NOT NULL,
    "fileSize" INTEGER NOT NULL,
    "mimeType" VARCHAR(100) NOT NULL,
    "uploadedBy" VARCHAR(255) NOT NULL,
    "uploadedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "isVerified" BOOLEAN DEFAULT false,
    "verifiedBy" VARCHAR(255),
    "verifiedAt" TIMESTAMP,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for StudentDocument
CREATE INDEX "StudentDocument_studentId_idx" ON "StudentDocument"("studentId");
CREATE INDEX "StudentDocument_documentType_idx" ON "StudentDocument"("documentType");

-- 5. Create TeacherResource table
CREATE TABLE "TeacherResource" (
    "id" SERIAL PRIMARY KEY,
    "teacherId" VARCHAR(255) NOT NULL,
    "teacherName" VARCHAR(255) NOT NULL,
    "resourceType" VARCHAR(50) NOT NULL, -- 'lesson_plan', 'worksheet', 'assessment', 'presentation'
    "subject" VARCHAR(100) NOT NULL,
    "className" VARCHAR(100),
    "title" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "fileName" VARCHAR(255) NOT NULL,
    "filePath" VARCHAR(500) NOT NULL,
    "fileSize" INTEGER NOT NULL,
    "mimeType" VARCHAR(100) NOT NULL,
    "uploadedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "isShared" BOOLEAN DEFAULT false,
    "downloadCount" INTEGER DEFAULT 0,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for TeacherResource
CREATE INDEX "TeacherResource_teacherId_idx" ON "TeacherResource"("teacherId");
CREATE INDEX "TeacherResource_resourceType_idx" ON "TeacherResource"("resourceType");
CREATE INDEX "TeacherResource_subject_idx" ON "TeacherResource"("subject");

-- Add comments for documentation
COMMENT ON TABLE "StudentPhoto" IS 'Stores student photos with proper file management';
COMMENT ON TABLE "ConductNote" IS 'Stores structured conduct notes for students';
COMMENT ON TABLE "ResourceFile" IS 'Enhanced resource management with proper file handling';
COMMENT ON TABLE "StudentDocument" IS 'Stores student documents with verification status';
COMMENT ON TABLE "TeacherResource" IS 'Stores teacher-uploaded resources and materials';
