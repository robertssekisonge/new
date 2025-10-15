"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const prisma_1 = require("../lib/prisma");
const router = (0, express_1.Router)();
// Get all financial records
router.get('/', async (req, res) => {
    try {
        if (process.env.VERBOSE_FINANCIAL_LOGS === '1') {
            console.log('Fetching all financial records...');
        }
        const records = await prisma_1.prisma.financialRecord.findMany({
            orderBy: { createdAt: 'desc' }
        });
        if (process.env.VERBOSE_FINANCIAL_LOGS === '1') {
            console.log(`Found ${records.length} financial records`);
        }
        res.json(records);
    }
    catch (error) {
        if (process.env.VERBOSE_FINANCIAL_LOGS === '1') {
            console.error('Error fetching financial records:', error);
        }
        res.status(500).json({ error: 'Failed to fetch financial records', details: error.message });
    }
});
// Get financial records for a specific student
router.get('/student/:studentId', async (req, res) => {
    try {
        const { studentId } = req.params;
        if (process.env.VERBOSE_FINANCIAL_LOGS === '1') {
            console.log(`Fetching financial records for student: ${studentId}`);
        }
        const records = await prisma_1.prisma.financialRecord.findMany({
            where: { studentId },
            orderBy: { createdAt: 'desc' }
        });
        if (process.env.VERBOSE_FINANCIAL_LOGS === '1') {
            console.log(`Found ${records.length} records for student ${studentId}`);
        }
        res.json(records);
    }
    catch (error) {
        if (process.env.VERBOSE_FINANCIAL_LOGS === '1') {
            console.error('Error fetching student financial records:', error);
        }
        res.status(500).json({ error: 'Failed to fetch student financial records', details: error.message });
    }
});
// Create a new financial record
router.post('/', async (req, res) => {
    try {
        const recordData = req.body;
        if (process.env.VERBOSE_FINANCIAL_LOGS === '1') {
            console.log('Creating new financial record:', recordData);
        }
        const newRecord = await prisma_1.prisma.financialRecord.create({
            data: {
                studentId: recordData.studentId,
                type: recordData.type,
                billingType: recordData.billingType,
                billingAmount: recordData.billingAmount,
                amount: recordData.amount,
                description: recordData.description,
                date: new Date(recordData.date),
                paymentDate: recordData.paymentDate ? new Date(recordData.paymentDate) : null,
                paymentTime: recordData.paymentTime,
                paymentMethod: recordData.paymentMethod,
                status: recordData.status,
                receiptNumber: recordData.receiptNumber,
                balance: recordData.balance || 0
            }
        });
        if (process.env.VERBOSE_FINANCIAL_LOGS === '1') {
            console.log('Financial record created successfully:', newRecord);
        }
        res.status(201).json(newRecord);
    }
    catch (error) {
        if (process.env.VERBOSE_FINANCIAL_LOGS === '1') {
            console.error('Error creating financial record:', error);
        }
        res.status(500).json({ error: 'Failed to create financial record', details: error.message });
    }
});
// Update a financial record
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;
        if (process.env.VERBOSE_FINANCIAL_LOGS === '1') {
            console.log(`Updating financial record ${id}:`, updateData);
        }
        const updatedRecord = await prisma_1.prisma.financialRecord.update({
            where: { id: parseInt(id) },
            data: {
                ...updateData,
                paymentDate: updateData.paymentDate ? new Date(updateData.paymentDate) : undefined,
                date: updateData.date ? new Date(updateData.date) : undefined,
                updatedAt: new Date()
            }
        });
        if (process.env.VERBOSE_FINANCIAL_LOGS === '1') {
            console.log('Financial record updated successfully:', updatedRecord);
        }
        res.json(updatedRecord);
    }
    catch (error) {
        if (process.env.VERBOSE_FINANCIAL_LOGS === '1') {
            console.error('Error updating financial record:', error);
        }
        res.status(500).json({ error: 'Failed to update financial record', details: error.message });
    }
});
// Delete a financial record
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        if (process.env.VERBOSE_FINANCIAL_LOGS === '1') {
            console.log(`Deleting financial record ${id}`);
        }
        await prisma_1.prisma.financialRecord.delete({
            where: { id: parseInt(id) }
        });
        if (process.env.VERBOSE_FINANCIAL_LOGS === '1') {
            console.log('Financial record deleted successfully');
        }
        res.status(204).send();
    }
    catch (error) {
        if (process.env.VERBOSE_FINANCIAL_LOGS === '1') {
            console.error('Error deleting financial record:', error);
        }
        res.status(500).json({ error: 'Failed to delete financial record', details: error.message });
    }
});
// Get financial summary for a student
router.get('/summary/:studentId', async (req, res) => {
    try {
        const { studentId } = req.params;
        if (process.env.VERBOSE_FINANCIAL_LOGS === '1') {
            console.log(`Fetching financial summary for student: ${studentId}`);
        }
        const records = await prisma_1.prisma.financialRecord.findMany({
            where: { studentId }
        });
        const summary = {
            totalFees: records.filter(r => r.type === 'fee').reduce((sum, r) => sum + r.amount, 0),
            totalPaid: records.filter(r => r.type === 'payment' && r.status === 'paid').reduce((sum, r) => sum + r.amount, 0),
            totalPending: records.filter(r => r.status === 'pending').reduce((sum, r) => sum + r.amount, 0),
            totalOverdue: records.filter(r => r.status === 'overdue').reduce((sum, r) => sum + r.amount, 0),
            balance: 0,
            recordCount: records.length
        };
        summary.balance = summary.totalFees - summary.totalPaid;
        if (process.env.VERBOSE_FINANCIAL_LOGS === '1') {
            console.log('Financial summary:', summary);
        }
        res.json(summary);
    }
    catch (error) {
        if (process.env.VERBOSE_FINANCIAL_LOGS === '1') {
            console.error('Error fetching financial summary:', error);
        }
        res.status(500).json({ error: 'Failed to fetch financial summary', details: error.message });
    }
});
exports.default = router;
