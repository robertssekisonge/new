"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ensureSettingsTable = ensureSettingsTable;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function ensureSettingsTable() {
    try {
        // Create Settings table if it doesn't exist with all required columns
        await prisma.$executeRawUnsafe(`
      CREATE TABLE IF NOT EXISTS "Settings" (
        "id" SERIAL PRIMARY KEY,
        "currentYear" TEXT,
        "currentTerm" TEXT,
        "securitySettings" TEXT,
        "createdAt" TIMESTAMP DEFAULT NOW(),
        "updatedAt" TIMESTAMP DEFAULT NOW(),
        "schoolName" TEXT,
        "schoolAddress" TEXT,
        "schoolPhone" TEXT,
        "schoolEmail" TEXT,
        "schoolMotto" TEXT,
        "schoolWebsite" TEXT,
        "schoolPOBox" TEXT,
        "schoolDistrict" TEXT,
        "schoolRegion" TEXT,
        "schoolCountry" TEXT DEFAULT 'Uganda',
        "schoolFounded" TEXT,
        "schoolRegistrationNumber" TEXT,
        "schoolLicenseNumber" TEXT,
        "schoolTaxNumber" TEXT,
        "termStart" TEXT,
        "termEnd" TEXT,
        "reportingDate" TEXT,
        "nextTermBegins" TEXT,
        "attendanceStart" TEXT,
        "attendanceEnd" TEXT,
        "publicHolidays" TEXT,
        "schoolNameSize" INTEGER DEFAULT 18,
        "schoolNameColor" TEXT DEFAULT '#0f172a',
        "mottoSize" INTEGER DEFAULT 12,
        "mottoColor" TEXT DEFAULT '#475569',
        "schoolBadge" TEXT,
        "docPrimaryColor" TEXT,
        "docFontFamily" TEXT,
        "docFontSize" INTEGER,
        "hrName" TEXT,
        "hrSignatureImage" TEXT,
        "bankDetailsHtml" TEXT,
        "rulesRegulationsHtml" TEXT,
        "headTeacherSignature" TEXT
      );
    `);
        // Ensure updatedAt function (idempotent via OR REPLACE)
        await prisma.$executeRawUnsafe(`
	  CREATE OR REPLACE FUNCTION set_settings_updated_at() RETURNS TRIGGER AS $$
	  BEGIN
	    NEW."updatedAt" = NOW();
	    RETURN NEW;
	  END;
	  $$ LANGUAGE plpgsql;
	`);
        // Ensure updatedAt trigger; ignore if it already exists
        try {
            await prisma.$executeRawUnsafe(`
		  CREATE TRIGGER settings_set_updated_at
		  BEFORE UPDATE ON "Settings"
		  FOR EACH ROW EXECUTE FUNCTION set_settings_updated_at();
		`);
        }
        catch (e) {
            // 42710 = duplicate_object (trigger already exists)
            if (!(e?.meta?.code === '42710' || e?.code === '42710')) {
                throw e;
            }
        }
        // Ensure a default row with id=1 exists
        await prisma.$executeRawUnsafe(`
      INSERT INTO "Settings" (
        id, "currentYear", "currentTerm", "securitySettings", 
        "createdAt", "updatedAt", "schoolName", "schoolAddress", 
        "schoolPhone", "schoolEmail", "schoolMotto", "schoolWebsite", 
        "schoolPOBox", "schoolDistrict", "schoolRegion", "schoolCountry", 
        "schoolFounded", "schoolRegistrationNumber", "schoolLicenseNumber", 
        "schoolTaxNumber", "termStart", "termEnd", "reportingDate", 
        "nextTermBegins", "attendanceStart", "attendanceEnd", "publicHolidays", 
        "schoolNameSize", "schoolNameColor", "mottoSize", "mottoColor", 
        "schoolBadge", "docPrimaryColor", "docFontFamily", "docFontSize", 
        "hrName", "hrSignatureImage", "bankDetailsHtml", "rulesRegulationsHtml", 
        "headTeacherSignature"
      )
      VALUES (
        1, 
        TO_CHAR(NOW(),'YYYY'), 
        'Term 1', 
        '{}',
        NOW(),
        NOW(),
        NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Uganda',
        NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL,
        18, '#0f172a', 12, '#475569', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL
      )
      ON CONFLICT (id) DO NOTHING;
    `);
    }
    catch (err) {
        console.error('Failed to ensure Settings table:', err);
    }
    finally {
        await prisma.$disconnect();
    }
}
// Auto-run when imported
ensureSettingsTable();
