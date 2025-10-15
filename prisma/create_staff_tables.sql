-- Create StaffRole table if it doesn't exist
CREATE TABLE IF NOT EXISTS "StaffRole" (
	"id" SERIAL PRIMARY KEY,
	"name" TEXT UNIQUE NOT NULL,
	"description" TEXT,
	"createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
	"updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Trigger to keep updatedAt in sync
DO $$
BEGIN
	IF NOT EXISTS (
		SELECT 1 FROM pg_proc WHERE proname = 'set_updated_at_timestamp'
	) THEN
		CREATE OR REPLACE FUNCTION set_updated_at_timestamp() RETURNS TRIGGER AS $$
		BEGIN
			NEW."updatedAt" = NOW();
			RETURN NEW;
		END;
		$$ LANGUAGE plpgsql;
	END IF;
END $$;

DO $$
BEGIN
	IF NOT EXISTS (
		SELECT 1 FROM pg_trigger WHERE tgname = 'staffrole_set_updated_at'
	) THEN
		CREATE TRIGGER staffrole_set_updated_at
		BEFORE UPDATE ON "StaffRole"
		FOR EACH ROW EXECUTE FUNCTION set_updated_at_timestamp();
	END IF;
END $$;

-- Create Staff table if it doesn't exist
CREATE TABLE IF NOT EXISTS "Staff" (
	"id" SERIAL PRIMARY KEY,
	"name" TEXT NOT NULL,
	"phone" TEXT,
	"email" TEXT,
	"role" TEXT,
	"dateOfBirth" TEXT,
	"village" TEXT,
	"nextOfKin" TEXT,
	"nextOfKinPhone" TEXT,
	"medicalIssues" TEXT,
	"contractDurationMonths" INTEGER,
	"nationalId" TEXT,
	"amountToPay" DOUBLE PRECISION DEFAULT 0,
	"hrNotes" TEXT,
	"bankAccountName" TEXT,
	"bankAccountNumber" TEXT,
	"bankName" TEXT,
	"bankBranch" TEXT,
	"mobileMoneyNumber" TEXT,
	"mobileMoneyProvider" TEXT,
	"cvFileName" TEXT,
	"cvFilePath" TEXT,
	"cvFileType" TEXT,
	"cvFileData" BYTEA,
	"passportPhotoFileName" TEXT,
	"passportPhotoFilePath" TEXT,
	"passportPhotoType" TEXT,
	"passportPhotoData" BYTEA,
	"attachments" TEXT,
	"notes" TEXT,
	"createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
	"updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

DO $$
BEGIN
	IF NOT EXISTS (
		SELECT 1 FROM pg_trigger WHERE tgname = 'staff_set_updated_at'
	) THEN
		CREATE TRIGGER staff_set_updated_at
		BEFORE UPDATE ON "Staff"
		FOR EACH ROW EXECUTE FUNCTION set_updated_at_timestamp();
	END IF;
END $$;

-- Ensure columns exist (idempotent adds for older databases)
ALTER TABLE "Staff" ADD COLUMN IF NOT EXISTS "nationalId" TEXT;
ALTER TABLE "Staff" ADD COLUMN IF NOT EXISTS "amountToPay" DOUBLE PRECISION DEFAULT 0;
ALTER TABLE "Staff" ADD COLUMN IF NOT EXISTS "cvFileType" TEXT;
ALTER TABLE "Staff" ADD COLUMN IF NOT EXISTS "cvFileData" BYTEA;
ALTER TABLE "Staff" ADD COLUMN IF NOT EXISTS "passportPhotoType" TEXT;
ALTER TABLE "Staff" ADD COLUMN IF NOT EXISTS "passportPhotoData" BYTEA;
