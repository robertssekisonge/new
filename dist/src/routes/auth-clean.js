"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const prisma_1 = require("../lib/prisma");
const bcrypt_1 = __importDefault(require("bcrypt"));
const router = (0, express_1.Router)();
// Login route
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }
        // Find user by email
        const user = await prisma_1.prisma.user.findFirst({
            where: { email },
            include: {
                privileges: true
            }
        });
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        // Verify password
        const isValidPassword = await bcrypt_1.default.compare(password, user.password);
        if (!isValidPassword) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        // Reset all lock fields on successful login
        await prisma_1.prisma.user.update({
            where: { id: user.id },
            data: {
                passwordAttempts: 0,
                lastLogin: new Date(),
                accountLocked: false,
                lockedUntil: null,
                lockReason: null
            }
        });
        // Return user data (without password)
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { password: _unused, ...userWithoutPassword } = user;
        res.json({
            ...userWithoutPassword,
            requiresPasswordReset: user.firstTimeLogin
        });
    }
    catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Login failed' });
    }
});
// Health check route
router.get('/health', (req, res) => {
    res.json({ status: 'OK', message: 'Auth routes working' });
});
exports.default = router;
