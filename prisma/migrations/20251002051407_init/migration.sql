-- CreateTable
CREATE TABLE "public"."User" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastLogin" TIMESTAMP(3),
    "firstTimeLogin" BOOLEAN NOT NULL DEFAULT true,
    "accountLocked" BOOLEAN NOT NULL DEFAULT false,
    "lockedUntil" TIMESTAMP(3),
    "lockReason" TEXT,
    "passwordAttempts" INTEGER NOT NULL DEFAULT 0,
    "lastPasswordAttempt" TIMESTAMP(3),
    "resetToken" TEXT,
    "resetTokenExpiry" TIMESTAMP(3),
    "gender" TEXT,
    "age" INTEGER,
    "residence" TEXT,
    "phone" TEXT,
    "photo" TEXT,
    "cv" TEXT,
    "assignedStream" TEXT,
    "assignedStreams" TEXT,
    "assignedClasses" TEXT,
    "studentId" TEXT,
    "address" TEXT,
    "occupation" TEXT,
    "studentIds" TEXT,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."UserPrivilege" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "privilege" TEXT NOT NULL,
    "assignedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" TIMESTAMP(3),

    CONSTRAINT "UserPrivilege_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Student" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "accessNumber" TEXT NOT NULL,
    "admissionId" TEXT,
    "nin" TEXT,
    "lin" TEXT,
    "age" INTEGER NOT NULL,
    "dateOfBirth" TEXT,
    "gender" TEXT,
    "phone" TEXT,
    "email" TEXT,
    "class" TEXT NOT NULL,
    "stream" TEXT NOT NULL,
    "needsSponsorship" BOOLEAN NOT NULL DEFAULT false,
    "sponsorshipStatus" TEXT NOT NULL DEFAULT 'none',
    "sponsorshipStory" TEXT,
    "photo" TEXT,
    "familyPhoto" TEXT,
    "passportPhoto" TEXT,
    "status" TEXT NOT NULL DEFAULT 'active',
    "flagReason" TEXT,
    "flagComment" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "classCompletion" TEXT,
    "careerAspiration" TEXT,
    "storyLocked" BOOLEAN NOT NULL DEFAULT false,
    "parentName" TEXT,
    "parentPhone" TEXT,
    "parentEmail" TEXT,
    "parentAddress" TEXT,
    "parentOccupation" TEXT,
    "parentStory" TEXT,
    "parentAge" INTEGER,
    "parentFamilySize" INTEGER,
    "parentRelationship" TEXT,
    "conductNotes" JSONB,
    "parentNin" TEXT,
    "parentNinType" TEXT DEFAULT 'NIN',
    "parentPhoneCountryCode" TEXT DEFAULT 'UG',
    "phoneCountryCode" TEXT DEFAULT 'UG',
    "feeBalance" DOUBLE PRECISION DEFAULT 0.0,
    "feesPaid" DOUBLE PRECISION DEFAULT 0.0,
    "totalFees" DOUBLE PRECISION DEFAULT 0.0,
    "address" TEXT,
    "hobbies" TEXT,
    "dreams" TEXT,
    "aspirations" TEXT,
    "medicalCondition" TEXT,
    "village" TEXT,
    "medicalProblems" TEXT,
    "individualFee" DOUBLE PRECISION,
    "secondParentName" TEXT,
    "secondParentNin" TEXT,
    "secondParentPhone" TEXT,
    "secondParentEmail" TEXT,
    "secondParentAddress" TEXT,
    "secondParentOccupation" TEXT,
    "secondParentPhoneCountryCode" TEXT DEFAULT 'UG',
    "admittedBy" TEXT DEFAULT 'admin',

    CONSTRAINT "Student_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Teacher" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "teacherId" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "qualification" TEXT,
    "experience" INTEGER,
    "hireDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Teacher_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Class" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "teacherId" INTEGER NOT NULL,
    "stream" TEXT,
    "grade" TEXT,
    "schedule" TEXT,
    "room" TEXT,
    "capacity" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Class_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Attendance" (
    "id" SERIAL NOT NULL,
    "studentId" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "time" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "teacherId" TEXT NOT NULL,
    "teacherName" TEXT NOT NULL,
    "remarks" TEXT,
    "notificationSent" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Attendance_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Payment" (
    "id" SERIAL NOT NULL,
    "studentId" TEXT NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "type" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "dueDate" TIMESTAMP(3) NOT NULL,
    "paidDate" TIMESTAMP(3),
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Payment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Message" (
    "id" SERIAL NOT NULL,
    "senderId" INTEGER NOT NULL,
    "receiverId" INTEGER,
    "title" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "type" TEXT NOT NULL DEFAULT 'GENERAL',
    "read" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Message_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Sponsorship" (
    "id" SERIAL NOT NULL,
    "studentId" INTEGER NOT NULL,
    "sponsorId" TEXT,
    "sponsorName" TEXT NOT NULL,
    "sponsorCountry" TEXT,
    "amount" DOUBLE PRECISION NOT NULL,
    "type" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3),
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Sponsorship_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Resource" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "fileType" TEXT NOT NULL,
    "fileData" TEXT NOT NULL,
    "classIds" TEXT,
    "uploadedBy" TEXT NOT NULL,
    "uploadedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Resource_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Notification" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "type" TEXT NOT NULL DEFAULT 'INFO',
    "read" BOOLEAN NOT NULL DEFAULT false,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Notification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Settings" (
    "id" SERIAL NOT NULL,
    "currentYear" TEXT,
    "currentTerm" TEXT,
    "securitySettings" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Settings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."BillingType" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "frequency" TEXT NOT NULL,
    "description" TEXT,
    "classId" TEXT,
    "className" TEXT,
    "year" TEXT DEFAULT '2025',
    "term" TEXT DEFAULT 'Term 1',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BillingType_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."WeeklyReport" (
    "id" SERIAL NOT NULL,
    "userId" TEXT NOT NULL,
    "userName" TEXT NOT NULL,
    "userRole" TEXT NOT NULL,
    "weekStart" TIMESTAMP(3) NOT NULL,
    "weekEnd" TIMESTAMP(3) NOT NULL,
    "reportType" TEXT NOT NULL DEFAULT 'user',
    "content" TEXT NOT NULL,
    "achievements" TEXT,
    "challenges" TEXT,
    "nextWeekGoals" TEXT,
    "attachments" TEXT,
    "status" TEXT NOT NULL DEFAULT 'submitted',
    "submittedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WeeklyReport_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ClinicRecord" (
    "id" SERIAL NOT NULL,
    "studentId" TEXT NOT NULL,
    "accessNumber" TEXT NOT NULL,
    "studentName" TEXT NOT NULL,
    "className" TEXT NOT NULL,
    "streamName" TEXT NOT NULL,
    "visitDate" TIMESTAMP(3) NOT NULL,
    "visitTime" TEXT NOT NULL,
    "symptoms" TEXT,
    "diagnosis" TEXT,
    "treatment" TEXT,
    "medication" TEXT,
    "cost" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "nurseId" TEXT NOT NULL,
    "nurseName" TEXT NOT NULL,
    "followUpRequired" BOOLEAN NOT NULL DEFAULT false,
    "followUpDate" TIMESTAMP(3),
    "parentNotified" BOOLEAN NOT NULL DEFAULT false,
    "status" TEXT NOT NULL DEFAULT 'resolved',
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ClinicRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."TimeTable" (
    "id" SERIAL NOT NULL,
    "day" TEXT NOT NULL,
    "startTime" TEXT NOT NULL,
    "endTime" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "teacherId" TEXT NOT NULL,
    "teacherName" TEXT NOT NULL,
    "classId" TEXT NOT NULL,
    "streamId" TEXT NOT NULL,
    "className" TEXT NOT NULL,
    "streamName" TEXT NOT NULL,
    "room" TEXT,
    "duration" INTEGER NOT NULL DEFAULT 60,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TimeTable_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."DroppedAccessNumber" (
    "id" SERIAL NOT NULL,
    "accessNumber" TEXT NOT NULL,
    "admissionId" TEXT,
    "studentName" TEXT,
    "className" TEXT,
    "streamName" TEXT,
    "reason" TEXT NOT NULL DEFAULT 'deleted',
    "droppedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DroppedAccessNumber_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."AcademicRecord" (
    "id" SERIAL NOT NULL,
    "studentId" TEXT NOT NULL,
    "studentName" TEXT NOT NULL,
    "className" TEXT NOT NULL,
    "streamName" TEXT NOT NULL,
    "term" TEXT NOT NULL,
    "year" TEXT NOT NULL,
    "subjects" TEXT NOT NULL,
    "totalMarks" INTEGER NOT NULL,
    "percentage" INTEGER NOT NULL,
    "overallGrade" TEXT NOT NULL,
    "position" INTEGER NOT NULL,
    "teacherId" TEXT NOT NULL,
    "teacherName" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AcademicRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."FinancialRecord" (
    "id" SERIAL NOT NULL,
    "studentId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "billingType" TEXT NOT NULL,
    "billingAmount" DOUBLE PRECISION NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "description" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "paymentDate" TIMESTAMP(3),
    "paymentTime" TEXT,
    "paymentMethod" TEXT,
    "status" TEXT NOT NULL,
    "receiptNumber" TEXT,
    "balance" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "FinancialRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."StudentPhoto" (
    "id" SERIAL NOT NULL,
    "studentId" TEXT NOT NULL,
    "photoType" TEXT NOT NULL,
    "fileName" TEXT NOT NULL,
    "filePath" TEXT NOT NULL,
    "fileSize" INTEGER NOT NULL,
    "mimeType" TEXT NOT NULL,
    "uploadedBy" TEXT NOT NULL,
    "uploadedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "StudentPhoto_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ConductNote" (
    "id" SERIAL NOT NULL,
    "studentId" TEXT NOT NULL,
    "studentName" TEXT NOT NULL,
    "className" TEXT NOT NULL,
    "streamName" TEXT NOT NULL,
    "noteType" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "severity" TEXT NOT NULL,
    "teacherId" TEXT NOT NULL,
    "teacherName" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ConductNote_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ResourceFile" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "fileName" TEXT NOT NULL,
    "filePath" TEXT NOT NULL,
    "fileSize" INTEGER NOT NULL,
    "mimeType" TEXT NOT NULL,
    "fileType" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "classIds" TEXT,
    "uploadedBy" TEXT NOT NULL,
    "uploadedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "isPublic" BOOLEAN NOT NULL DEFAULT false,
    "downloadCount" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ResourceFile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."StudentDocument" (
    "id" SERIAL NOT NULL,
    "studentId" TEXT NOT NULL,
    "studentName" TEXT NOT NULL,
    "documentType" TEXT NOT NULL,
    "fileName" TEXT NOT NULL,
    "filePath" TEXT NOT NULL,
    "fileSize" INTEGER NOT NULL,
    "mimeType" TEXT NOT NULL,
    "uploadedBy" TEXT NOT NULL,
    "uploadedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "isVerified" BOOLEAN NOT NULL DEFAULT false,
    "verifiedBy" TEXT,
    "verifiedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "StudentDocument_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."TeacherResource" (
    "id" SERIAL NOT NULL,
    "teacherId" TEXT NOT NULL,
    "teacherName" TEXT NOT NULL,
    "resourceType" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "className" TEXT,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "fileName" TEXT NOT NULL,
    "filePath" TEXT NOT NULL,
    "fileSize" INTEGER NOT NULL,
    "mimeType" TEXT NOT NULL,
    "uploadedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "isShared" BOOLEAN NOT NULL DEFAULT false,
    "downloadCount" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TeacherResource_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."InteractionAnalytics" (
    "id" SERIAL NOT NULL,
    "userId" TEXT NOT NULL,
    "userName" TEXT NOT NULL,
    "userRole" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "component" TEXT NOT NULL,
    "targetId" TEXT,
    "targetName" TEXT,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "metadata" TEXT,
    "sessionId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "InteractionAnalytics_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."FeeStructure" (
    "id" SERIAL NOT NULL,
    "className" TEXT NOT NULL,
    "feeName" TEXT NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "frequency" TEXT NOT NULL,
    "description" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "FeeStructure_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "public"."User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Student_accessNumber_key" ON "public"."Student"("accessNumber");

-- CreateIndex
CREATE UNIQUE INDEX "Student_admissionId_key" ON "public"."Student"("admissionId");

-- CreateIndex
CREATE UNIQUE INDEX "Teacher_userId_key" ON "public"."Teacher"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Teacher_teacherId_key" ON "public"."Teacher"("teacherId");

-- CreateIndex
CREATE UNIQUE INDEX "DroppedAccessNumber_accessNumber_key" ON "public"."DroppedAccessNumber"("accessNumber");

-- CreateIndex
CREATE UNIQUE INDEX "AcademicRecord_studentId_term_year_key" ON "public"."AcademicRecord"("studentId", "term", "year");

-- CreateIndex
CREATE INDEX "FinancialRecord_studentId_idx" ON "public"."FinancialRecord"("studentId");

-- CreateIndex
CREATE INDEX "FinancialRecord_status_idx" ON "public"."FinancialRecord"("status");

-- CreateIndex
CREATE INDEX "FinancialRecord_date_idx" ON "public"."FinancialRecord"("date");

-- CreateIndex
CREATE INDEX "StudentPhoto_studentId_idx" ON "public"."StudentPhoto"("studentId");

-- CreateIndex
CREATE INDEX "StudentPhoto_photoType_idx" ON "public"."StudentPhoto"("photoType");

-- CreateIndex
CREATE INDEX "ConductNote_studentId_idx" ON "public"."ConductNote"("studentId");

-- CreateIndex
CREATE INDEX "ConductNote_noteType_idx" ON "public"."ConductNote"("noteType");

-- CreateIndex
CREATE INDEX "ConductNote_date_idx" ON "public"."ConductNote"("date");

-- CreateIndex
CREATE INDEX "ResourceFile_fileType_idx" ON "public"."ResourceFile"("fileType");

-- CreateIndex
CREATE INDEX "ResourceFile_category_idx" ON "public"."ResourceFile"("category");

-- CreateIndex
CREATE INDEX "ResourceFile_uploadedBy_idx" ON "public"."ResourceFile"("uploadedBy");

-- CreateIndex
CREATE INDEX "StudentDocument_studentId_idx" ON "public"."StudentDocument"("studentId");

-- CreateIndex
CREATE INDEX "StudentDocument_documentType_idx" ON "public"."StudentDocument"("documentType");

-- CreateIndex
CREATE INDEX "TeacherResource_teacherId_idx" ON "public"."TeacherResource"("teacherId");

-- CreateIndex
CREATE INDEX "TeacherResource_resourceType_idx" ON "public"."TeacherResource"("resourceType");

-- CreateIndex
CREATE INDEX "TeacherResource_subject_idx" ON "public"."TeacherResource"("subject");

-- CreateIndex
CREATE INDEX "InteractionAnalytics_userId_idx" ON "public"."InteractionAnalytics"("userId");

-- CreateIndex
CREATE INDEX "InteractionAnalytics_action_idx" ON "public"."InteractionAnalytics"("action");

-- CreateIndex
CREATE INDEX "InteractionAnalytics_component_idx" ON "public"."InteractionAnalytics"("component");

-- CreateIndex
CREATE INDEX "InteractionAnalytics_timestamp_idx" ON "public"."InteractionAnalytics"("timestamp");

-- CreateIndex
CREATE INDEX "InteractionAnalytics_sessionId_idx" ON "public"."InteractionAnalytics"("sessionId");

-- CreateIndex
CREATE INDEX "FeeStructure_className_idx" ON "public"."FeeStructure"("className");

-- CreateIndex
CREATE INDEX "FeeStructure_feeName_idx" ON "public"."FeeStructure"("feeName");

-- AddForeignKey
ALTER TABLE "public"."UserPrivilege" ADD CONSTRAINT "UserPrivilege_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Teacher" ADD CONSTRAINT "Teacher_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Class" ADD CONSTRAINT "Class_teacherId_fkey" FOREIGN KEY ("teacherId") REFERENCES "public"."Teacher"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Message" ADD CONSTRAINT "Message_senderId_fkey" FOREIGN KEY ("senderId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Notification" ADD CONSTRAINT "Notification_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
