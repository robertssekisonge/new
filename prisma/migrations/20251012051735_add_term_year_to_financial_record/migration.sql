-- AlterTable
ALTER TABLE "public"."FinancialRecord" ADD COLUMN     "term" TEXT,
ADD COLUMN     "year" INTEGER;

-- CreateIndex
CREATE INDEX "FinancialRecord_term_year_idx" ON "public"."FinancialRecord"("term", "year");
