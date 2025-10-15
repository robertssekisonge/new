-- Add currency columns to financial tables
-- This migration adds currency support to all financial tables

-- Add currency columns to SchoolFunding table
ALTER TABLE "SchoolFunding" 
ADD COLUMN IF NOT EXISTS "originalCurrency" TEXT DEFAULT 'UGX',
ADD COLUMN IF NOT EXISTS "originalAmount" DOUBLE PRECISION,
ADD COLUMN IF NOT EXISTS "exchangeRate" DOUBLE PRECISION DEFAULT 1.0;

-- Add currency columns to FoundationFunding table
ALTER TABLE "FoundationFunding" 
ADD COLUMN IF NOT EXISTS "originalCurrency" TEXT DEFAULT 'UGX',
ADD COLUMN IF NOT EXISTS "originalAmount" DOUBLE PRECISION,
ADD COLUMN IF NOT EXISTS "exchangeRate" DOUBLE PRECISION DEFAULT 1.0;

-- Add currency columns to FarmIncome table
ALTER TABLE "FarmIncome" 
ADD COLUMN IF NOT EXISTS "originalCurrency" TEXT DEFAULT 'UGX',
ADD COLUMN IF NOT EXISTS "originalAmount" DOUBLE PRECISION,
ADD COLUMN IF NOT EXISTS "exchangeRate" DOUBLE PRECISION DEFAULT 1.0;

-- Add currency columns to ClinicIncome table
ALTER TABLE "ClinicIncome" 
ADD COLUMN IF NOT EXISTS "originalCurrency" TEXT DEFAULT 'UGX',
ADD COLUMN IF NOT EXISTS "originalAmount" DOUBLE PRECISION,
ADD COLUMN IF NOT EXISTS "exchangeRate" DOUBLE PRECISION DEFAULT 1.0;

-- Add currency columns to Expenditure table
ALTER TABLE "Expenditure" 
ADD COLUMN IF NOT EXISTS "originalCurrency" TEXT DEFAULT 'UGX',
ADD COLUMN IF NOT EXISTS "originalAmount" DOUBLE PRECISION,
ADD COLUMN IF NOT EXISTS "exchangeRate" DOUBLE PRECISION DEFAULT 1.0;

-- Add currency columns to FundAllocation table
ALTER TABLE "FundAllocation" 
ADD COLUMN IF NOT EXISTS "originalCurrency" TEXT DEFAULT 'UGX',
ADD COLUMN IF NOT EXISTS "originalAmount" DOUBLE PRECISION,
ADD COLUMN IF NOT EXISTS "exchangeRate" DOUBLE PRECISION DEFAULT 1.0;

-- Add currency columns to FinancialRecord table (if it exists)
DO $$ 
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'FinancialRecord') THEN
        ALTER TABLE "FinancialRecord" 
        ADD COLUMN IF NOT EXISTS "originalCurrency" TEXT DEFAULT 'UGX',
        ADD COLUMN IF NOT EXISTS "originalAmount" DOUBLE PRECISION,
        ADD COLUMN IF NOT EXISTS "exchangeRate" DOUBLE PRECISION DEFAULT 1.0;
    END IF;
END $$;

-- Add currency columns to Payment table (if it exists)
DO $$ 
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'Payment') THEN
        ALTER TABLE "Payment" 
        ADD COLUMN IF NOT EXISTS "originalCurrency" TEXT DEFAULT 'UGX',
        ADD COLUMN IF NOT EXISTS "originalAmount" DOUBLE PRECISION,
        ADD COLUMN IF NOT EXISTS "exchangeRate" DOUBLE PRECISION DEFAULT 1.0;
    END IF;
END $$;

-- Create currency exchange rates table
CREATE TABLE IF NOT EXISTS "CurrencyExchangeRates" (
    "id" SERIAL PRIMARY KEY,
    "fromCurrency" TEXT NOT NULL,
    "toCurrency" TEXT NOT NULL,
    "rate" DOUBLE PRECISION NOT NULL,
    "effectiveDate" TIMESTAMP NOT NULL DEFAULT NOW(),
    "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    UNIQUE("fromCurrency", "toCurrency", "effectiveDate")
);

-- Insert default exchange rates (UGX as base currency)
INSERT INTO "CurrencyExchangeRates" ("fromCurrency", "toCurrency", "rate", "effectiveDate") VALUES
('USD', 'UGX', 3700.0, NOW()),
('EUR', 'UGX', 4000.0, NOW()),
('GBP', 'UGX', 4600.0, NOW()),
('UGX', 'UGX', 1.0, NOW())
ON CONFLICT ("fromCurrency", "toCurrency", "effectiveDate") DO NOTHING;

-- Update existing records to have UGX as default currency
UPDATE "SchoolFunding" SET 
    "originalCurrency" = 'UGX',
    "originalAmount" = "amount",
    "exchangeRate" = 1.0
WHERE "originalCurrency" IS NULL;

UPDATE "FoundationFunding" SET 
    "originalCurrency" = 'UGX',
    "originalAmount" = "amount",
    "exchangeRate" = 1.0
WHERE "originalCurrency" IS NULL;

UPDATE "FarmIncome" SET 
    "originalCurrency" = 'UGX',
    "originalAmount" = "amount",
    "exchangeRate" = 1.0
WHERE "originalCurrency" IS NULL;

UPDATE "ClinicIncome" SET 
    "originalCurrency" = 'UGX',
    "originalAmount" = "amount",
    "exchangeRate" = 1.0
WHERE "originalCurrency" IS NULL;

UPDATE "Expenditure" SET 
    "originalCurrency" = 'UGX',
    "originalAmount" = "amount",
    "exchangeRate" = 1.0
WHERE "originalCurrency" IS NULL;

UPDATE "FundAllocation" SET 
    "originalCurrency" = 'UGX',
    "originalAmount" = "allocatedAmount",
    "exchangeRate" = 1.0
WHERE "originalCurrency" IS NULL;





