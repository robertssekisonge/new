-- AlterTable
ALTER TABLE "public"."Message" ADD COLUMN     "isPinned" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "priority" TEXT NOT NULL DEFAULT 'normal',
ADD COLUMN     "studentId" TEXT;

-- AlterTable
ALTER TABLE "public"."Settings" ADD COLUMN     "attendanceEnd" TEXT,
ADD COLUMN     "attendanceStart" TEXT,
ADD COLUMN     "bankDetailsHtml" TEXT,
ADD COLUMN     "docFontFamily" TEXT,
ADD COLUMN     "docFontSize" INTEGER,
ADD COLUMN     "docPrimaryColor" TEXT,
ADD COLUMN     "headTeacherSignature" TEXT,
ADD COLUMN     "hrName" TEXT,
ADD COLUMN     "hrSignatureImage" TEXT,
ADD COLUMN     "mottoColor" TEXT DEFAULT '#475569',
ADD COLUMN     "mottoSize" INTEGER DEFAULT 12,
ADD COLUMN     "nextTermBegins" TEXT,
ADD COLUMN     "publicHolidays" TEXT,
ADD COLUMN     "reportingDate" TEXT,
ADD COLUMN     "rulesRegulationsHtml" TEXT,
ADD COLUMN     "schoolAddress" TEXT,
ADD COLUMN     "schoolBadge" TEXT,
ADD COLUMN     "schoolCountry" TEXT DEFAULT 'Uganda',
ADD COLUMN     "schoolDistrict" TEXT,
ADD COLUMN     "schoolEmail" TEXT,
ADD COLUMN     "schoolFounded" TEXT,
ADD COLUMN     "schoolLicenseNumber" TEXT,
ADD COLUMN     "schoolMotto" TEXT,
ADD COLUMN     "schoolName" TEXT,
ADD COLUMN     "schoolNameColor" TEXT DEFAULT '#0f172a',
ADD COLUMN     "schoolNameSize" INTEGER DEFAULT 18,
ADD COLUMN     "schoolPOBox" TEXT,
ADD COLUMN     "schoolPhone" TEXT,
ADD COLUMN     "schoolRegion" TEXT,
ADD COLUMN     "schoolRegistrationNumber" TEXT,
ADD COLUMN     "schoolTaxNumber" TEXT,
ADD COLUMN     "schoolWebsite" TEXT,
ADD COLUMN     "termEnd" TEXT,
ADD COLUMN     "termStart" TEXT;

-- AlterTable
ALTER TABLE "public"."Staff" ADD COLUMN     "cvFileData" BYTEA,
ADD COLUMN     "cvFileType" TEXT,
ADD COLUMN     "passportPhotoData" BYTEA,
ADD COLUMN     "passportPhotoType" TEXT;

-- AlterTable
ALTER TABLE "public"."User" ADD COLUMN     "signature" TEXT;

-- CreateTable
CREATE TABLE "public"."ClinicIncome" (
    "id" SERIAL NOT NULL,
    "incomeType" TEXT NOT NULL,
    "source" TEXT NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "description" TEXT,
    "date" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "recordedBy" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'active',
    "createdAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ClinicIncome_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Expenditure" (
    "id" SERIAL NOT NULL,
    "expenseType" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "description" TEXT,
    "fundSource" TEXT,
    "date" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "recordedBy" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'active',
    "receiptNumber" TEXT,
    "createdAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Expenditure_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."FarmIncome" (
    "id" SERIAL NOT NULL,
    "incomeType" TEXT NOT NULL,
    "source" TEXT NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "description" TEXT,
    "date" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "recordedBy" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'active',
    "createdAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FarmIncome_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."FinancialStatement" (
    "id" SERIAL NOT NULL,
    "statementType" TEXT NOT NULL,
    "period" TEXT NOT NULL,
    "totalIncome" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "totalExpenses" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "netIncome" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "generatedBy" TEXT NOT NULL,
    "generatedAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" TEXT NOT NULL DEFAULT 'active',
    "createdAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FinancialStatement_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."FoundationFunding" (
    "id" SERIAL NOT NULL,
    "fundType" TEXT NOT NULL,
    "source" TEXT NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "description" TEXT,
    "date" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "recordedBy" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'active',
    "createdAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FoundationFunding_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."FundAllocation" (
    "id" SERIAL NOT NULL,
    "fundSource" TEXT NOT NULL,
    "allocatedAmount" DOUBLE PRECISION NOT NULL,
    "allocatedFor" TEXT NOT NULL,
    "description" TEXT,
    "date" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "allocatedBy" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'active',
    "createdAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FundAllocation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."SchoolFunding" (
    "id" SERIAL NOT NULL,
    "fundType" TEXT NOT NULL,
    "source" TEXT NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "description" TEXT,
    "date" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "recordedBy" TEXT NOT NULL,
    "originalAmount" DOUBLE PRECISION,
    "originalCurrency" TEXT,
    "exchangeRate" DOUBLE PRECISION,
    "status" TEXT NOT NULL DEFAULT 'active',
    "createdAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SchoolFunding_pkey" PRIMARY KEY ("id")
);
