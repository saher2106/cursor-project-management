"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const zod_1 = require("zod");
const prisma_1 = require("../prisma");
const router = (0, express_1.Router)();
const jwtSecret = process.env.JWT_SECRET || 'dev_jwt_secret_change_me';
const registerSchema = zod_1.z.object({
    tcNo: zod_1.z.string().min(3),
    name: zod_1.z.string().min(1),
    surname: zod_1.z.string().min(1),
    birthDate: zod_1.z.string().transform((v) => new Date(v)),
    email: zod_1.z.string().email(),
    username: zod_1.z.string().min(3),
    password: zod_1.z.string().min(6),
});
router.post('/register', async (req, res) => {
    const parse = registerSchema.safeParse(req.body);
    if (!parse.success) {
        return res.status(400).json({ error: parse.error.flatten() });
    }
    const data = parse.data;
    const passwordHash = await bcryptjs_1.default.hash(data.password, 10);
    try {
        const user = await prisma_1.prisma.user.create({
            data: {
                tcNo: data.tcNo,
                name: data.name,
                surname: data.surname,
                birthDate: data.birthDate,
                email: data.email,
                username: data.username,
                passwordHash,
            },
            select: { id: true, username: true, email: true, role: true },
        });
        return res.status(201).json(user);
    }
    catch (e) {
        if (e.code === 'P2002') {
            return res.status(409).json({ error: 'User with provided unique field already exists' });
        }
        return res.status(500).json({ error: 'Failed to register' });
    }
});
const loginSchema = zod_1.z.object({
    username: zod_1.z.string(),
    password: zod_1.z.string(),
});
router.post('/login', async (req, res) => {
    const parse = loginSchema.safeParse(req.body);
    if (!parse.success) {
        return res.status(400).json({ error: parse.error.flatten() });
    }
    const { username, password } = parse.data;
    const user = await prisma_1.prisma.user.findUnique({ where: { username } });
    if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }
    const ok = await bcryptjs_1.default.compare(password, user.passwordHash);
    if (!ok) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = jsonwebtoken_1.default.sign({ id: user.id, role: user.role }, jwtSecret, { expiresIn: '7d' });
    return res.json({ token, user: { id: user.id, username: user.username, role: user.role } });
});
exports.default = router;
//# sourceMappingURL=auth.js.map