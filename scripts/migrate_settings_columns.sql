-- Migration script to add missing columns to Settings table
-- This adds all the school information fields that are missing

-- Add school information columns
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "schoolName" TEXT;
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "schoolAddress" TEXT;
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "schoolPhone" TEXT;
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "schoolEmail" TEXT;
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "schoolMotto" TEXT;
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "schoolWebsite" TEXT;
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "schoolPOBox" TEXT;
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "schoolDistrict" TEXT;
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "schoolRegion" TEXT;
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "schoolCountry" TEXT DEFAULT 'Uganda';
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "schoolFounded" TEXT;
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "schoolRegistrationNumber" TEXT;
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "schoolLicenseNumber" TEXT;
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "schoolTaxNumber" TEXT;

-- Add term dates columns
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "termStart" TEXT;
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "termEnd" TEXT;
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "reportingDate" TEXT;
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "nextTermBegins" TEXT;

-- Add attendance configuration columns
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "attendanceStart" TEXT;
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "attendanceEnd" TEXT;
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "publicHolidays" TEXT;

-- Add styling and branding columns
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "schoolNameSize" INTEGER DEFAULT 18;
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "schoolNameColor" TEXT DEFAULT '#0f172a';
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "mottoSize" INTEGER DEFAULT 12;
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "mottoColor" TEXT DEFAULT '#475569';
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "schoolBadge" TEXT;

-- Add document styling columns
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "docPrimaryColor" TEXT;
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "docFontFamily" TEXT;
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "docFontSize" INTEGER;

-- Add HR/Document columns
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "hrName" TEXT;
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "hrSignatureImage" TEXT;

-- Add bank details and rules columns
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "bankDetailsHtml" TEXT;
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "rulesRegulationsHtml" TEXT;

-- Add timestamps if they don't exist
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP;

-- Create trigger for updatedAt if it doesn't exist
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_proc WHERE proname = 'set_settings_updated_at'
    ) THEN
        CREATE OR REPLACE FUNCTION set_settings_updated_at() RETURNS TRIGGER AS $$
        BEGIN
            NEW."updatedAt" = CURRENT_TIMESTAMP;
            RETURN NEW;
        END;
        $$ LANGUAGE plpgsql;
        
        CREATE TRIGGER settings_set_updated_at
        BEFORE UPDATE ON "Settings"
        FOR EACH ROW EXECUTE FUNCTION set_settings_updated_at();
    END IF;
END $$;

-- Ensure a default row exists
INSERT INTO "Settings" (id, "currentYear", "currentTerm", "securitySettings")
VALUES (1, TO_CHAR(NOW(),'YYYY'), 'Term 1', '{}')
ON CONFLICT (id) DO NOTHING;

COMMENT ON TABLE "Settings" IS 'School settings and configuration';


