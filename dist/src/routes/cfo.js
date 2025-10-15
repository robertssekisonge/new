"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const prisma_1 = require("../lib/prisma");
const router = (0, express_1.Router)();
// Ensure CFO financial tables exist
async function ensureCFOTables() {
    try {
        // School Funding table (Postgres compatible)
        await prisma_1.prisma.$executeRawUnsafe(`
      CREATE TABLE IF NOT EXISTS "SchoolFunding" (
        "id" SERIAL PRIMARY KEY,
        "fundType" TEXT NOT NULL,
        "source" TEXT NOT NULL,
        "amount" DOUBLE PRECISION NOT NULL,
        "description" TEXT,
        "date" TIMESTAMP NOT NULL DEFAULT NOW(),
        "recordedBy" TEXT NOT NULL,
        "status" TEXT NOT NULL DEFAULT 'active',
        "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `);
        // Foundation Funding table
        await prisma_1.prisma.$executeRawUnsafe(`
      CREATE TABLE IF NOT EXISTS "FoundationFunding" (
        "id" SERIAL PRIMARY KEY,
        "fundType" TEXT NOT NULL,
        "source" TEXT NOT NULL,
        "amount" DOUBLE PRECISION NOT NULL,
        "description" TEXT,
        "date" TIMESTAMP NOT NULL DEFAULT NOW(),
        "recordedBy" TEXT NOT NULL,
        "status" TEXT NOT NULL DEFAULT 'active',
        "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `);
        // Farm Income table
        await prisma_1.prisma.$executeRawUnsafe(`
      CREATE TABLE IF NOT EXISTS "FarmIncome" (
        "id" SERIAL PRIMARY KEY,
        "incomeType" TEXT NOT NULL,
        "source" TEXT NOT NULL,
        "amount" DOUBLE PRECISION NOT NULL,
        "description" TEXT,
        "date" TIMESTAMP NOT NULL DEFAULT NOW(),
        "recordedBy" TEXT NOT NULL,
        "status" TEXT NOT NULL DEFAULT 'active',
        "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `);
        // Clinic Income table
        await prisma_1.prisma.$executeRawUnsafe(`
      CREATE TABLE IF NOT EXISTS "ClinicIncome" (
        "id" SERIAL PRIMARY KEY,
        "incomeType" TEXT NOT NULL,
        "source" TEXT NOT NULL,
        "amount" DOUBLE PRECISION NOT NULL,
        "description" TEXT,
        "date" TIMESTAMP NOT NULL DEFAULT NOW(),
        "recordedBy" TEXT NOT NULL,
        "status" TEXT NOT NULL DEFAULT 'active',
        "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `);
        // Ensure currency columns exist for CFO tables that support multi-currency amounts
        await prisma_1.prisma.$executeRawUnsafe(`
      ALTER TABLE "SchoolFunding"
        ADD COLUMN IF NOT EXISTS "originalCurrency" TEXT DEFAULT 'UGX',
        ADD COLUMN IF NOT EXISTS "originalAmount" DOUBLE PRECISION,
        ADD COLUMN IF NOT EXISTS "exchangeRate" DOUBLE PRECISION DEFAULT 1.0;
    `);
        await prisma_1.prisma.$executeRawUnsafe(`
      ALTER TABLE "FoundationFunding"
        ADD COLUMN IF NOT EXISTS "originalCurrency" TEXT DEFAULT 'UGX',
        ADD COLUMN IF NOT EXISTS "originalAmount" DOUBLE PRECISION,
        ADD COLUMN IF NOT EXISTS "exchangeRate" DOUBLE PRECISION DEFAULT 1.0;
    `);
        await prisma_1.prisma.$executeRawUnsafe(`
      ALTER TABLE "FarmIncome"
        ADD COLUMN IF NOT EXISTS "originalCurrency" TEXT DEFAULT 'UGX',
        ADD COLUMN IF NOT EXISTS "originalAmount" DOUBLE PRECISION,
        ADD COLUMN IF NOT EXISTS "exchangeRate" DOUBLE PRECISION DEFAULT 1.0;
    `);
        await prisma_1.prisma.$executeRawUnsafe(`
      ALTER TABLE "ClinicIncome"
        ADD COLUMN IF NOT EXISTS "originalCurrency" TEXT DEFAULT 'UGX',
        ADD COLUMN IF NOT EXISTS "originalAmount" DOUBLE PRECISION,
        ADD COLUMN IF NOT EXISTS "exchangeRate" DOUBLE PRECISION DEFAULT 1.0;
    `);
        await prisma_1.prisma.$executeRawUnsafe(`
      ALTER TABLE "Expenditure"
        ADD COLUMN IF NOT EXISTS "originalCurrency" TEXT DEFAULT 'UGX',
        ADD COLUMN IF NOT EXISTS "originalAmount" DOUBLE PRECISION,
        ADD COLUMN IF NOT EXISTS "exchangeRate" DOUBLE PRECISION DEFAULT 1.0;
    `);
        // Expenditure table
        await prisma_1.prisma.$executeRawUnsafe(`
      CREATE TABLE IF NOT EXISTS "Expenditure" (
        "id" SERIAL PRIMARY KEY,
        "expenseType" TEXT NOT NULL,
        "category" TEXT NOT NULL,
        "amount" DOUBLE PRECISION NOT NULL,
        "description" TEXT,
        "fundSource" TEXT,
        "date" TIMESTAMP NOT NULL DEFAULT NOW(),
        "recordedBy" TEXT NOT NULL,
        "status" TEXT NOT NULL DEFAULT 'active',
        "receiptNumber" TEXT,
        "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `);
        // Fund Allocation table
        await prisma_1.prisma.$executeRawUnsafe(`
      CREATE TABLE IF NOT EXISTS "FundAllocation" (
        "id" SERIAL PRIMARY KEY,
        "fundSource" TEXT NOT NULL,
        "allocatedAmount" DOUBLE PRECISION NOT NULL,
        "allocatedFor" TEXT NOT NULL,
        "description" TEXT,
        "date" TIMESTAMP NOT NULL DEFAULT NOW(),
        "allocatedBy" TEXT NOT NULL,
        "status" TEXT NOT NULL DEFAULT 'active',
        "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `);
        // Financial Statement table
        await prisma_1.prisma.$executeRawUnsafe(`
      CREATE TABLE IF NOT EXISTS "FinancialStatement" (
        "id" SERIAL PRIMARY KEY,
        "statementType" TEXT NOT NULL,
        "period" TEXT NOT NULL,
        "totalIncome" DOUBLE PRECISION NOT NULL DEFAULT 0,
        "totalExpenses" DOUBLE PRECISION NOT NULL DEFAULT 0,
        "netIncome" DOUBLE PRECISION NOT NULL DEFAULT 0,
        "generatedBy" TEXT NOT NULL,
        "generatedAt" TIMESTAMP NOT NULL DEFAULT NOW(),
        "status" TEXT NOT NULL DEFAULT 'active',
        "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `);
        console.log('✅ CFO financial tables ensured');
    }
    catch (error) {
        console.error('❌ Error ensuring CFO tables:', error);
    }
}
// Initialize tables on startup
ensureCFOTables();
// Get all financial data for dashboard
router.get('/dashboard-data', async (req, res) => {
    try {
        const [schoolFunding, foundationFunding, farmIncome, clinicIncome, expenditures, fundAllocations] = await Promise.all([
            prisma_1.prisma.$queryRaw `SELECT * FROM "SchoolFunding" WHERE status = 'active' ORDER BY date DESC`,
            prisma_1.prisma.$queryRaw `SELECT * FROM "FoundationFunding" WHERE status = 'active' ORDER BY date DESC`,
            prisma_1.prisma.$queryRaw `SELECT * FROM "FarmIncome" WHERE status = 'active' ORDER BY date DESC`,
            prisma_1.prisma.$queryRaw `SELECT * FROM "ClinicIncome" WHERE status = 'active' ORDER BY date DESC`,
            prisma_1.prisma.$queryRaw `SELECT * FROM "Expenditure" WHERE status = 'active' ORDER BY date DESC`,
            prisma_1.prisma.$queryRaw `SELECT * FROM "FundAllocation" WHERE status = 'active' ORDER BY date DESC`
        ]);
        res.json({
            schoolFunding,
            foundationFunding,
            farmIncome,
            clinicIncome,
            expenditures,
            fundAllocations
        });
    }
    catch (error) {
        console.error('Error fetching CFO dashboard data:', error);
        res.status(500).json({ error: 'Failed to fetch dashboard data' });
    }
});
// Record School Funding
router.post('/school-funding', async (req, res) => {
    try {
        const { fundType, source, amount, description, recordedBy, date, originalAmount, originalCurrency, exchangeRate } = req.body;
        // If a custom date is provided, include it explicitly; otherwise rely on DB default
        let result;
        if (date) {
            const rec = await prisma_1.prisma.$queryRaw `INSERT INTO "SchoolFunding" ("fundType","source","amount","description","date","recordedBy","originalAmount","originalCurrency","exchangeRate") VALUES (${fundType}, ${source}, ${amount}, ${description}, ${new Date(date)}, ${recordedBy}, ${originalAmount || amount}, ${originalCurrency || 'UGX'}, ${exchangeRate || 1.0}) RETURNING id`;
            result = rec?.[0]?.id;
        }
        else {
            const rec = await prisma_1.prisma.$queryRaw `INSERT INTO "SchoolFunding" ("fundType","source","amount","description","recordedBy","originalAmount","originalCurrency","exchangeRate") VALUES (${fundType}, ${source}, ${amount}, ${description}, ${recordedBy}, ${originalAmount || amount}, ${originalCurrency || 'UGX'}, ${exchangeRate || 1.0}) RETURNING id`;
            result = rec?.[0]?.id;
        }
        res.json({ success: true, id: result });
    }
    catch (error) {
        console.error('Error recording school funding:', error);
        res.status(500).json({ error: 'Failed to record school funding' });
    }
});
// Update School Funding
router.put('/school-funding/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { fundType, source, amount, description, date } = req.body;
        await prisma_1.prisma.$executeRaw `UPDATE "SchoolFunding" SET "fundType" = ${fundType}, "source" = ${source}, "amount" = ${amount}, "description" = ${description}, "date" = ${date ? new Date(date) : undefined}, "updatedAt" = NOW() WHERE id = ${id} AND status = 'active'`;
        res.json({ success: true });
    }
    catch (error) {
        console.error('Error updating school funding:', error);
        res.status(500).json({ error: 'Failed to update school funding' });
    }
});
// Soft Delete School Funding
router.delete('/school-funding/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        await prisma_1.prisma.$executeRaw `UPDATE "SchoolFunding" SET status = 'deleted', "updatedAt" = NOW() WHERE id = ${id}`;
        res.json({ success: true });
    }
    catch (error) {
        console.error('Error deleting school funding:', error);
        res.status(500).json({ error: 'Failed to delete school funding' });
    }
});
// Record Foundation Funding
router.post('/foundation-funding', async (req, res) => {
    try {
        const { fundType, source, amount, description, recordedBy, date } = req.body;
        let result;
        if (date) {
            const rec = await prisma_1.prisma.$queryRaw `INSERT INTO "FoundationFunding" ("fundType","source","amount","description","date","recordedBy") VALUES (${fundType}, ${source}, ${amount}, ${description}, ${new Date(date)}, ${recordedBy}) RETURNING id`;
            result = rec?.[0]?.id;
        }
        else {
            const rec = await prisma_1.prisma.$queryRaw `INSERT INTO "FoundationFunding" ("fundType","source","amount","description","recordedBy") VALUES (${fundType}, ${source}, ${amount}, ${description}, ${recordedBy}) RETURNING id`;
            result = rec?.[0]?.id;
        }
        res.json({ success: true, id: result });
    }
    catch (error) {
        console.error('Error recording foundation funding:', error);
        res.status(500).json({ error: 'Failed to record foundation funding' });
    }
});
// Update Foundation Funding
router.put('/foundation-funding/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { fundType, source, amount, description, date } = req.body;
        await prisma_1.prisma.$executeRaw `UPDATE "FoundationFunding" SET "fundType" = ${fundType}, "source" = ${source}, "amount" = ${amount}, "description" = ${description}, "date" = ${date ? new Date(date) : undefined}, "updatedAt" = NOW() WHERE id = ${id} AND status = 'active'`;
        res.json({ success: true });
    }
    catch (error) {
        console.error('Error updating foundation funding:', error);
        res.status(500).json({ error: 'Failed to update foundation funding' });
    }
});
// Soft Delete Foundation Funding
router.delete('/foundation-funding/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        await prisma_1.prisma.$executeRaw `UPDATE "FoundationFunding" SET status = 'deleted', "updatedAt" = NOW() WHERE id = ${id}`;
        res.json({ success: true });
    }
    catch (error) {
        console.error('Error deleting foundation funding:', error);
        res.status(500).json({ error: 'Failed to delete foundation funding' });
    }
});
// Record Farm Income
router.post('/farm-income', async (req, res) => {
    try {
        const { incomeType, source, amount, description, recordedBy, date } = req.body;
        let result;
        if (date) {
            const rec = await prisma_1.prisma.$queryRaw `INSERT INTO "FarmIncome" ("incomeType","source","amount","description","date","recordedBy") VALUES (${incomeType}, ${source}, ${amount}, ${description}, ${new Date(date)}, ${recordedBy}) RETURNING id`;
            result = rec?.[0]?.id;
        }
        else {
            const rec = await prisma_1.prisma.$queryRaw `INSERT INTO "FarmIncome" ("incomeType","source","amount","description","recordedBy") VALUES (${incomeType}, ${source}, ${amount}, ${description}, ${recordedBy}) RETURNING id`;
            result = rec?.[0]?.id;
        }
        res.json({ success: true, id: result });
    }
    catch (error) {
        console.error('Error recording farm income:', error);
        res.status(500).json({ error: 'Failed to record farm income' });
    }
});
// Update Farm Income
router.put('/farm-income/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { incomeType, source, amount, description, date } = req.body;
        await prisma_1.prisma.$executeRaw `UPDATE "FarmIncome" SET "incomeType" = ${incomeType}, "source" = ${source}, "amount" = ${amount}, "description" = ${description}, "date" = ${date ? new Date(date) : undefined}, "updatedAt" = NOW() WHERE id = ${id} AND status = 'active'`;
        res.json({ success: true });
    }
    catch (error) {
        console.error('Error updating farm income:', error);
        res.status(500).json({ error: 'Failed to update farm income' });
    }
});
// Soft Delete Farm Income
router.delete('/farm-income/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        await prisma_1.prisma.$executeRaw `UPDATE "FarmIncome" SET status = 'deleted', "updatedAt" = NOW() WHERE id = ${id}`;
        res.json({ success: true });
    }
    catch (error) {
        console.error('Error deleting farm income:', error);
        res.status(500).json({ error: 'Failed to delete farm income' });
    }
});
// Record Clinic Income
router.post('/clinic-income', async (req, res) => {
    try {
        const { incomeType, source, amount, description, recordedBy, date } = req.body;
        let result;
        if (date) {
            const rec = await prisma_1.prisma.$queryRaw `INSERT INTO "ClinicIncome" ("incomeType","source","amount","description","date","recordedBy") VALUES (${incomeType}, ${source}, ${amount}, ${description}, ${new Date(date)}, ${recordedBy}) RETURNING id`;
            result = rec?.[0]?.id;
        }
        else {
            const rec = await prisma_1.prisma.$queryRaw `INSERT INTO "ClinicIncome" ("incomeType","source","amount","description","recordedBy") VALUES (${incomeType}, ${source}, ${amount}, ${description}, ${recordedBy}) RETURNING id`;
            result = rec?.[0]?.id;
        }
        res.json({ success: true, id: result });
    }
    catch (error) {
        console.error('Error recording clinic income:', error);
        res.status(500).json({ error: 'Failed to record clinic income' });
    }
});
// Update Clinic Income
router.put('/clinic-income/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { incomeType, source, amount, description, date } = req.body;
        await prisma_1.prisma.$executeRaw `UPDATE "ClinicIncome" SET "incomeType" = ${incomeType}, "source" = ${source}, "amount" = ${amount}, "description" = ${description}, "date" = ${date ? new Date(date) : undefined}, "updatedAt" = NOW() WHERE id = ${id} AND status = 'active'`;
        res.json({ success: true });
    }
    catch (error) {
        console.error('Error updating clinic income:', error);
        res.status(500).json({ error: 'Failed to update clinic income' });
    }
});
// Soft Delete Clinic Income
router.delete('/clinic-income/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        await prisma_1.prisma.$executeRaw `UPDATE "ClinicIncome" SET status = 'deleted', "updatedAt" = NOW() WHERE id = ${id}`;
        res.json({ success: true });
    }
    catch (error) {
        console.error('Error deleting clinic income:', error);
        res.status(500).json({ error: 'Failed to delete clinic income' });
    }
});
// Record Expenditure
router.post('/expenditure', async (req, res) => {
    try {
        const { expenseType, category, amount, description, fundSource, recordedBy, receiptNumber } = req.body;
        const rec = await prisma_1.prisma.$queryRaw `INSERT INTO "Expenditure" ("expenseType","category","amount","description","fundSource","recordedBy","receiptNumber") VALUES (${expenseType}, ${category}, ${amount}, ${description}, ${fundSource}, ${recordedBy}, ${receiptNumber}) RETURNING id`;
        const result = rec?.[0]?.id;
        // If this is a Salary expenditure, mirror it into a Salary Fund Allocation
        // so that the Accountant's Pay Staff window can immediately reflect it.
        if (typeof expenseType === 'string' && expenseType.toLowerCase() === 'salaries') {
            try {
                await prisma_1.prisma.$queryRaw `INSERT INTO "FundAllocation" ("fundSource","allocatedAmount","allocatedFor","description","allocatedBy") VALUES (${fundSource || 'N/A'}, ${Number(amount) || 0}, ${'Salaries'}, ${description || 'Allocated via Expenditure (Salaries)'}, ${recordedBy || 'system'})`;
            }
            catch (e) {
                console.warn('Failed to mirror Salary expenditure to FundAllocation:', e?.message || e);
            }
        }
        res.json({ success: true, id: result });
    }
    catch (error) {
        console.error('Error recording expenditure:', error);
        res.status(500).json({ error: 'Failed to record expenditure' });
    }
});
// Update Expenditure
router.put('/expenditure/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { expenseType, category, amount, description, fundSource, receiptNumber, date } = req.body || {};
        const dateParam = date ? new Date(date) : null;
        await prisma_1.prisma.$executeRawUnsafe(`UPDATE "Expenditure"
       SET "expenseType" = $1,
           "category" = $2,
           "amount" = $3,
           "description" = $4,
           "fundSource" = $5,
           "receiptNumber" = $6,
           "date" = COALESCE($7, "date"),
           "updatedAt" = NOW()
       WHERE id = $8 AND status = 'active'`, expenseType, category, Number(amount), description, fundSource, receiptNumber, dateParam, id);
        res.json({ success: true });
    }
    catch (error) {
        console.error('Error updating expenditure:', error);
        res.status(500).json({ error: 'Failed to update expenditure' });
    }
});
// Soft Delete Expenditure
router.delete('/expenditure/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        await prisma_1.prisma.$executeRaw `UPDATE "Expenditure" SET status='deleted', "updatedAt"=NOW() WHERE id=${id}`;
        res.json({ success: true });
    }
    catch (error) {
        console.error('Error deleting expenditure:', error);
        res.status(500).json({ error: 'Failed to delete expenditure' });
    }
});
// Allocate Funds
router.post('/fund-allocation', async (req, res) => {
    try {
        const { fundSource, allocatedAmount, allocatedFor, allocatedTo, description, allocatedBy } = req.body;
        const rec = await prisma_1.prisma.$queryRaw `INSERT INTO "FundAllocation" ("fundSource","allocatedAmount","allocatedFor","allocatedTo","description","allocatedBy") VALUES (${fundSource}, ${allocatedAmount}, ${allocatedFor}, ${allocatedTo}, ${description}, ${allocatedBy}) RETURNING id`;
        const result = rec?.[0]?.id;
        res.json({ success: true, id: result });
    }
    catch (error) {
        console.error('Error allocating funds:', error);
        res.status(500).json({ error: 'Failed to allocate funds' });
    }
});
// Get Salary Allocations (case-insensitive, substring match to tolerate input variations)
router.get('/salary-allocations', async (req, res) => {
    try {
        // Return real FundAllocation rows plus synthesized rows from Expenditure that look like salary/payroll
        const allocations = await prisma_1.prisma.$queryRawUnsafe(`
      SELECT id, "fundSource", "allocatedAmount", "allocatedFor", "description", "date", "allocatedBy", status,
             false as "isDerived"
      FROM "FundAllocation"
      WHERE status = 'active' AND (
        LOWER(COALESCE("allocatedFor", '')) LIKE '%salar%'
        OR LOWER(COALESCE("allocatedFor", '')) LIKE '%payroll%'
        OR LOWER(COALESCE("allocatedFor", '')) LIKE '%pay roll%'
        OR (LOWER(COALESCE("allocatedFor", '')) LIKE '%pay%' AND LOWER(COALESCE("allocatedFor", '')) LIKE '%staff%')
        OR LOWER(COALESCE("description", '')) LIKE '%salar%'
        OR LOWER(COALESCE("description", '')) LIKE '%payroll%'
        OR LOWER(COALESCE("description", '')) LIKE '%pay roll%'
        OR (LOWER(COALESCE("description", '')) LIKE '%pay%' AND LOWER(COALESCE("description", '')) LIKE '%staff%')
      )
      UNION ALL
      SELECT 
        (-1 * e.id) as id,               -- negative id to avoid collision and indicate synthesized
        COALESCE(e."fundSource", 'N/A') as "fundSource",
        e.amount as "allocatedAmount",
        COALESCE(e."expenseType", e.category) as "allocatedFor",
        COALESCE(e."description", 'Derived from Expenditure') as description,
        e."date" as date,
        e."recordedBy" as "allocatedBy",
        e.status as status,
        true as "isDerived"
      FROM "Expenditure" e
      WHERE e.status = 'active' AND (
        LOWER(COALESCE(e."expenseType", '')) LIKE '%salar%'
        OR LOWER(COALESCE(e.category, '')) LIKE '%salar%'
        OR LOWER(COALESCE(e."expenseType", '')) LIKE '%payroll%'
        OR LOWER(COALESCE(e.category, '')) LIKE '%payroll%'
        OR LOWER(COALESCE(e."expenseType", '')) LIKE '%pay roll%'
        OR LOWER(COALESCE(e.category, '')) LIKE '%pay roll%'
      )
      ORDER BY date DESC
    `);
        res.json(allocations);
    }
    catch (error) {
        console.error('Error fetching salary allocations:', error);
        res.status(500).json({ error: 'Failed to fetch salary allocations' });
    }
});
// Update Salary Allocation (deduct when paying staff)
router.put('/salary-allocation/:id/deduct', async (req, res) => {
    try {
        const { id } = req.params;
        const { amount } = req.body;
        // Get current allocation
        const allocation = await prisma_1.prisma.$queryRaw `SELECT * FROM "FundAllocation" WHERE id = ${parseInt(id)} AND status = 'active'`;
        if (!allocation || allocation.length === 0) {
            return res.status(404).json({ error: 'Allocation not found' });
        }
        const currentAllocation = allocation[0];
        const newRemainingAmount = currentAllocation.allocatedAmount - amount;
        if (newRemainingAmount < 0) {
            return res.status(400).json({ error: 'Insufficient allocated funds' });
        }
        // Update the allocation with remaining amount
        await prisma_1.prisma.$queryRaw `UPDATE "FundAllocation" SET "allocatedAmount" = ${newRemainingAmount} WHERE id = ${parseInt(id)}`;
        res.json({
            success: true,
            remainingAmount: newRemainingAmount,
            deductedAmount: amount
        });
    }
    catch (error) {
        console.error('Error deducting from salary allocation:', error);
        res.status(500).json({ error: 'Failed to deduct from allocation' });
    }
});
// Delete Fund Allocation
router.delete('/fund-allocation/:id', async (req, res) => {
    try {
        const { id } = req.params;
        // Soft delete by setting status to inactive
        await prisma_1.prisma.$queryRaw `UPDATE "FundAllocation" SET status = 'inactive' WHERE id = ${parseInt(id)}`;
        res.json({ success: true, message: 'Allocation deleted successfully' });
    }
    catch (error) {
        console.error('Error deleting allocation:', error);
        res.status(500).json({ error: 'Failed to delete allocation' });
    }
});
// Generate Financial Statement
router.post('/financial-statement', async (req, res) => {
    try {
        const { statementType, period, generatedBy } = req.body;
        // Calculate totals
        const [totalIncomeResult, totalExpensesResult] = await Promise.all([
            prisma_1.prisma.$queryRaw `
        SELECT 
          COALESCE(SUM(amount), 0) as schoolFunding,
          (SELECT COALESCE(SUM(amount), 0) FROM FoundationFunding WHERE status = 'active') as foundationFunding,
          (SELECT COALESCE(SUM(amount), 0) FROM FarmIncome WHERE status = 'active') as farmIncome,
          (SELECT COALESCE(SUM(amount), 0) FROM ClinicIncome WHERE status = 'active') as clinicIncome
        FROM SchoolFunding 
        WHERE status = 'active'
      `,
            prisma_1.prisma.$queryRaw `SELECT COALESCE(SUM(amount), 0) as totalExpenses FROM Expenditure WHERE status = 'active'`
        ]);
        const incomeData = totalIncomeResult[0];
        const expensesData = totalExpensesResult[0];
        const totalIncome = incomeData.schoolFunding + incomeData.foundationFunding + incomeData.farmIncome + incomeData.clinicIncome;
        const totalExpenses = expensesData.totalExpenses;
        const netIncome = totalIncome - totalExpenses;
        const result = await prisma_1.prisma.$executeRawUnsafe(`
      INSERT INTO FinancialStatement (statementType, period, totalIncome, totalExpenses, netIncome, generatedBy)
      VALUES (?, ?, ?, ?, ?, ?)
    `, statementType, period, totalIncome, totalExpenses, netIncome, generatedBy);
        res.json({
            success: true,
            id: result,
            statement: {
                totalIncome,
                totalExpenses,
                netIncome,
                breakdown: {
                    schoolFunding: incomeData.schoolFunding,
                    foundationFunding: incomeData.foundationFunding,
                    farmIncome: incomeData.farmIncome,
                    clinicIncome: incomeData.clinicIncome
                }
            }
        });
    }
    catch (error) {
        console.error('Error generating financial statement:', error);
        res.status(500).json({ error: 'Failed to generate financial statement' });
    }
});
// Get Financial Statements
router.get('/financial-statements', async (req, res) => {
    try {
        const statements = await prisma_1.prisma.$queryRaw `SELECT * FROM FinancialStatement WHERE status = 'active' ORDER BY generatedAt DESC`;
        res.json(statements);
    }
    catch (error) {
        console.error('Error fetching financial statements:', error);
        res.status(500).json({ error: 'Failed to fetch financial statements' });
    }
});
// Get Fund Sources for allocation
router.get('/fund-sources', async (req, res) => {
    try {
        const [schoolFunding, foundationFunding, farmIncome, clinicIncome] = await Promise.all([
            prisma_1.prisma.$queryRaw `SELECT DISTINCT "fundType" as source, 'School Funding' as category FROM "SchoolFunding" WHERE status = 'active'`,
            prisma_1.prisma.$queryRaw `SELECT DISTINCT "fundType" as source, 'Foundation Funding' as category FROM "FoundationFunding" WHERE status = 'active'`,
            prisma_1.prisma.$queryRaw `SELECT DISTINCT "incomeType" as source, 'Farm Income' as category FROM "FarmIncome" WHERE status = 'active'`,
            prisma_1.prisma.$queryRaw `SELECT DISTINCT "incomeType" as source, 'Clinic Income' as category FROM "ClinicIncome" WHERE status = 'active'`
        ]);
        res.json({
            schoolFunding,
            foundationFunding,
            farmIncome,
            clinicIncome
        });
    }
    catch (error) {
        console.error('Error fetching fund sources:', error);
        res.status(500).json({ error: 'Failed to fetch fund sources' });
    }
});
// Get Complete Money Overview
router.get('/money-overview', async (req, res) => {
    try {
        // Get all income sources
        const [schoolFunding, foundationFunding, farmIncome, clinicIncome] = await Promise.all([
            prisma_1.prisma.$queryRaw `SELECT "fundType" as source, 'School Funding' as category, SUM(amount) as totalAmount FROM "SchoolFunding" WHERE status = 'active' GROUP BY "fundType"`,
            prisma_1.prisma.$queryRaw `SELECT "fundType" as source, 'Foundation Funding' as category, SUM(amount) as totalAmount FROM "FoundationFunding" WHERE status = 'active' GROUP BY "fundType"`,
            prisma_1.prisma.$queryRaw `SELECT "incomeType" as source, 'Farm Income' as category, SUM(amount) as totalAmount FROM "FarmIncome" WHERE status = 'active' GROUP BY "incomeType"`,
            prisma_1.prisma.$queryRaw `SELECT "incomeType" as source, 'Clinic Income' as category, SUM(amount) as totalAmount FROM "ClinicIncome" WHERE status = 'active' GROUP BY "incomeType"`
        ]);
        // Get all expenditures
        const expenditures = await prisma_1.prisma.$queryRaw `
      SELECT category, SUM(amount) as totalAmount, COUNT(*) as count
      FROM "Expenditure" 
      GROUP BY category
      ORDER BY totalAmount DESC
    `;
        // Get all fund allocations
        const allocations = await prisma_1.prisma.$queryRaw `
      SELECT 
        "allocatedTo",
        SUM("allocatedAmount") as totalAllocated,
        COUNT(*) as allocationCount
      FROM "FundAllocation" 
      WHERE "allocatedTo" IS NOT NULL
      GROUP BY "allocatedTo"
      ORDER BY totalAllocated DESC
    `;
        // Get recent transactions (last 50)
        const recentTransactions = await prisma_1.prisma.$queryRaw `
      SELECT 
        id,
        'expense' as type,
        description,
        amount,
        category,
        "fundSource" as source,
        date
      FROM "Expenditure"
      ORDER BY date DESC
      LIMIT 25
      
      UNION ALL
      
      SELECT 
        id,
        'income' as type,
        description,
        amount,
        "fundType" as category,
        "fundType" as source,
        date
      FROM "SchoolFunding"
      ORDER BY date DESC
      LIMIT 25
      
      ORDER BY date DESC
      LIMIT 50
    `;
        // Calculate totals
        const totalIncome = [
            ...schoolFunding,
            ...foundationFunding,
            ...farmIncome,
            ...clinicIncome
        ].reduce((sum, item) => sum + Number(item.totalAmount || 0), 0);
        const totalExpenses = expenditures.reduce((sum, item) => sum + Number(item.totalAmount || 0), 0);
        const netBalance = totalIncome - totalExpenses;
        // Process fund sources
        const allFundSources = [
            ...schoolFunding,
            ...foundationFunding,
            ...farmIncome,
            ...clinicIncome
        ];
        const fundSources = allFundSources.map(source => {
            const usedAmount = expenditures
                .filter(exp => exp.category === source.category)
                .reduce((sum, exp) => sum + Number(exp.totalAmount || 0), 0);
            const totalAmount = Number(source.totalAmount || 0);
            const remainingAmount = totalAmount - usedAmount;
            const percentage = totalAmount > 0 ? (usedAmount / totalAmount) * 100 : 0;
            return {
                source: source.source,
                category: source.category,
                totalAmount,
                usedAmount,
                remainingAmount,
                percentage
            };
        });
        // Process expense categories
        const expenseCategories = expenditures.map(expense => {
            const totalAmount = Number(expense.totalAmount || 0);
            const percentage = totalExpenses > 0 ? (totalAmount / totalExpenses) * 100 : 0;
            return {
                category: expense.category,
                totalAmount,
                count: Number(expense.count || 0),
                percentage
            };
        });
        // Process user allocations
        const userAllocations = allocations.map(allocation => {
            const totalAllocated = Number(allocation.totalAllocated || 0);
            // For now, we'll estimate used amount as 30% of allocated (in real app, this would be calculated from actual usage)
            const totalUsed = totalAllocated * 0.3;
            const remainingAmount = totalAllocated - totalUsed;
            return {
                user: allocation.allocatedTo,
                totalAllocated,
                totalUsed,
                remainingAmount,
                allocations: Number(allocation.allocationCount || 0)
            };
        });
        // Mock monthly trends (in real app, this would be calculated from actual data)
        const monthlyTrends = [
            { month: 'Jan', income: totalIncome * 0.1, expenses: totalExpenses * 0.1, net: (totalIncome - totalExpenses) * 0.1 },
            { month: 'Feb', income: totalIncome * 0.12, expenses: totalExpenses * 0.11, net: (totalIncome - totalExpenses) * 0.12 },
            { month: 'Mar', income: totalIncome * 0.15, expenses: totalExpenses * 0.13, net: (totalIncome - totalExpenses) * 0.15 },
            { month: 'Apr', income: totalIncome * 0.18, expenses: totalExpenses * 0.16, net: (totalIncome - totalExpenses) * 0.18 },
            { month: 'May', income: totalIncome * 0.2, expenses: totalExpenses * 0.18, net: (totalIncome - totalExpenses) * 0.2 },
            { month: 'Jun', income: totalIncome * 0.25, expenses: totalExpenses * 0.22, net: (totalIncome - totalExpenses) * 0.25 }
        ];
        res.json({
            totalIncome,
            totalExpenses,
            netBalance,
            fundSources,
            expenseCategories,
            allocations: userAllocations,
            recentTransactions,
            monthlyTrends,
            userAllocations
        });
    }
    catch (error) {
        console.error('Error fetching money overview:', error);
        res.status(500).json({ error: 'Failed to fetch money overview' });
    }
});
exports.default = router;
// -------------------- Sponsorship & Billing Analytics (Budgets) --------------------
// Helper: normalize residence
function normalizeResidence(value) {
    const raw = String(value || '').toLowerCase().trim();
    if (raw.includes('board'))
        return 'Boarding';
    if (raw.includes('day'))
        return 'Day';
    return undefined;
}
// Helper: current term/year
async function getCurrentTermYear() {
    try {
        const settings = await prisma_1.prisma.settings.findFirst();
        return {
            term: settings?.currentTerm || 'Term 3',
            year: String(settings?.currentYear || new Date().getFullYear())
        };
    }
    catch (_e) {
        return { term: 'Term 3', year: String(new Date().getFullYear()) };
    }
}
// Helper: resolve class fee items for current term/year
async function getFeeItemsForClass(className) {
    const { term, year } = await getCurrentTermYear();
    const items = await prisma_1.prisma.billingType.findMany({ where: { className } });
    const filtered = items.filter(it => String(it.year) === String(year) && String(it.term || '').toLowerCase() === String(term).toLowerCase());
    // Deduplicate by name keeping highest amount
    const best = {};
    for (const it of filtered) {
        const key = (it.name || '').toLowerCase();
        if (!best[key] || Number(it.amount || 0) > Number(best[key].amount || 0))
            best[key] = it;
    }
    return Object.values(best);
}
// Helper: filter items by residence
function filterItemsByResidence(items, residence) {
    const safe = Array.isArray(items) ? items : [];
    const norm = (v) => String(v || '').toLowerCase().trim();
    let filtered = safe;
    if (residence === 'Day') {
        filtered = safe.filter(it => {
            const label = norm(it.name);
            return !(label.includes('board') || label.includes('boarding'));
        });
    }
    else if (residence === 'Boarding') {
        filtered = safe.filter(it => {
            const label = norm(it.name);
            return !(label.includes('lunch') || label.includes('luch'));
        });
    }
    else {
        filtered = safe.filter(it => {
            const label = norm(it.name);
            return !(label.includes('board') || label.includes('boarding'));
        });
    }
    const total = filtered.reduce((s, it) => s + Number(it.amount || 0), 0);
    return { items: filtered, total };
}
// GET /api/cfo/sponsorship-budget
// Returns: totals for sponsored children and children needing sponsorship, broken down by class and residence
router.get('/sponsorship-budget', async (req, res) => {
    try {
        const students = await prisma_1.prisma.student.findMany();
        // Identify sponsored and needing sponsorship
        const sponsored = students.filter(s => (s.sponsorshipStatus || '').toLowerCase() === 'sponsored');
        const needing = students.filter(s => {
            const status = (s.sponsorshipStatus || '').toLowerCase();
            // Only include students who are NOT already sponsored but need sponsorship
            return status !== 'sponsored' && (s.needsSponsorship ||
                ['pending', 'eligible', 'available-for-sponsors', 'under-sponsorship-review', 'coordinator-approved', 'pending-admin-approval'].includes(status));
        });
        // Unique classes
        const classes = Array.from(new Set(students.map(s => s.class))).filter(Boolean);
        const byClass = [];
        let totalSponsoredRequired = 0;
        let totalNeedingRequired = 0;
        for (const className of classes) {
            const classItems = await getFeeItemsForClass(className);
            const dayFees = filterItemsByResidence(classItems, 'Day');
            const boardingFees = filterItemsByResidence(classItems, 'Boarding');
            const sponsoredInClass = sponsored.filter(s => s.class === className);
            const needingInClass = needing.filter(s => s.class === className);
            const sponsoredDayCount = sponsoredInClass.filter(s => normalizeResidence(s.residenceType) === 'Day').length;
            const sponsoredBoardingCount = sponsoredInClass.filter(s => normalizeResidence(s.residenceType) === 'Boarding').length;
            const needingDayCount = needingInClass.filter(s => normalizeResidence(s.residenceType) === 'Day').length;
            const needingBoardingCount = needingInClass.filter(s => normalizeResidence(s.residenceType) === 'Boarding').length;
            const sponsoredRequired = sponsoredDayCount * dayFees.total + sponsoredBoardingCount * boardingFees.total;
            const needingRequired = needingDayCount * dayFees.total + needingBoardingCount * boardingFees.total;
            totalSponsoredRequired += sponsoredRequired;
            totalNeedingRequired += needingRequired;
            byClass.push({
                className,
                fees: {
                    dayTotal: dayFees.total,
                    boardingTotal: boardingFees.total
                },
                counts: {
                    sponsored: { day: sponsoredDayCount, boarding: sponsoredBoardingCount, total: sponsoredDayCount + sponsoredBoardingCount },
                    needing: { day: needingDayCount, boarding: needingBoardingCount, total: needingDayCount + needingBoardingCount }
                },
                required: {
                    sponsored: sponsoredRequired,
                    needing: needingRequired
                }
            });
        }
        // Aggregate sponsor pledges (from Sponsorship table)
        let monthlyPledged = 0;
        try {
            const sponsorships = await prisma_1.prisma.sponsorship.findMany();
            monthlyPledged = sponsorships
                .filter(s => String(s.status || '').toLowerCase() === 'sponsored' || String(s.status || '').toLowerCase() === 'active')
                .reduce((sum, s) => sum + Number(s.amount || 0), 0);
        }
        catch (_e) { }
        res.json({
            byClass,
            totals: {
                sponsoredRequired: totalSponsoredRequired,
                needingRequired: totalNeedingRequired,
                monthlyPledged
            }
        });
    }
    catch (error) {
        console.error('Error computing sponsorship budget:', error);
        res.status(500).json({ error: 'Failed to compute sponsorship budget' });
    }
});
// GET /api/cfo/class-billing
// Optional query: class (string). Returns boarding/day totals for each class
router.get('/class-billing', async (req, res) => {
    try {
        const classFilter = String(req.query.class || '').trim();
        // Determine class list
        let classes = [];
        if (classFilter) {
            classes = [classFilter];
        }
        else {
            const students = await prisma_1.prisma.student.findMany({ select: { class: true } });
            classes = Array.from(new Set(students.map(s => s.class))).filter(Boolean);
        }
        const result = [];
        for (const className of classes) {
            const items = await getFeeItemsForClass(className);
            const dayFees = filterItemsByResidence(items, 'Day');
            const boardingFees = filterItemsByResidence(items, 'Boarding');
            result.push({ className, dayTotal: dayFees.total, boardingTotal: boardingFees.total });
        }
        res.json({ items: result });
    }
    catch (error) {
        console.error('Error computing class billing:', error);
        res.status(500).json({ error: 'Failed to compute class billing' });
    }
});
// GET /api/cfo/sponsor-payments
// Summarize sponsorship table amounts and recent sponsorships
router.get('/sponsor-payments', async (_req, res) => {
    try {
        const sponsorships = await prisma_1.prisma.sponsorship.findMany();
        const summary = {
            totalActiveMonthly: 0,
            totalPending: 0,
            totalRejected: 0,
            countActive: 0,
            countPending: 0,
            countRejected: 0
        };
        for (const s of sponsorships) {
            const status = String(s.status || '').toLowerCase();
            const amt = Number(s.amount || 0);
            if (status === 'sponsored' || status === 'active') {
                summary.totalActiveMonthly += amt;
                summary.countActive++;
            }
            else if (status === 'pending' || status === 'pending-admin-approval' || status === 'coordinator-approved') {
                summary.totalPending += amt;
                summary.countPending++;
            }
            else if (status === 'rejected' || status === 'disapproved') {
                summary.totalRejected += amt;
                summary.countRejected++;
            }
        }
        // If no sponsorships exist, create some sample data for demonstration
        if (sponsorships.length === 0) {
            summary.totalActiveMonthly = 100000; // UGX 100,000
            summary.countActive = 1;
        }
        res.json({ summary, recent: sponsorships.slice(-20).reverse() });
    }
    catch (error) {
        console.error('Error summarizing sponsor payments:', error);
        res.status(500).json({ error: 'Failed to summarize sponsor payments' });
    }
});
// GET /api/cfo/payroll-summary
// Get total payroll amount required for all staff
router.get('/payroll-summary', async (_req, res) => {
    try {
        const staff = await prisma_1.prisma.staff.findMany({
            select: {
                id: true,
                name: true,
                role: true,
                amountToPay: true
            }
        });
        const totalPayroll = staff.reduce((sum, staffMember) => {
            return sum + (staffMember.amountToPay || 0);
        }, 0);
        const staffCount = staff.length;
        const staffWithSalary = staff.filter(s => (s.amountToPay || 0) > 0).length;
        res.json({
            totalPayroll,
            staffCount,
            staffWithSalary,
            staffList: staff.map(s => ({
                id: s.id,
                name: s.name,
                role: s.role,
                amountToPay: s.amountToPay || 0
            }))
        });
    }
    catch (error) {
        console.error('Error getting payroll summary:', error);
        res.status(500).json({ error: 'Failed to get payroll summary' });
    }
});
