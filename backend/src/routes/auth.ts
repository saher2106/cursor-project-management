import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { prisma } from '../prisma';

const router = Router();
const jwtSecret = process.env.JWT_SECRET || 'dev_jwt_secret_change_me';

const registerSchema = z.object({
  tcNo: z.string().min(3),
  username: z.string().min(3),
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(6),
});

router.post('/register', async (req, res) => {
  const parse = registerSchema.safeParse(req.body);
  if (!parse.success) {
    return res.status(400).json({ error: parse.error.flatten() });
  }
  const data = parse.data;
  const passwordHash = await bcrypt.hash(data.password, 10);
  try {
    const user = await prisma.user.create({
      data: {
        tcNo: data.tcNo,
        name: data.name,
        email: data.email,
        username: data.username,
        passwordHash,
      },
      select: { id: true, username: true, email: true, role: true },
    });
    return res.status(201).json(user);
  } catch (e: any) {
    if (e.code === 'P2002') {
      return res.status(409).json({ error: 'User with provided unique field already exists' });
    }
    return res.status(500).json({ error: 'Failed to register' });
  }
});

const loginSchema = z.object({
  username: z.string(),
  password: z.string(),
});

router.post('/login', async (req, res) => {
  const parse = loginSchema.safeParse(req.body);
  if (!parse.success) {
    return res.status(400).json({ error: parse.error.flatten() });
  }
  const { username, password } = parse.data;
  const user = await prisma.user.findUnique({ where: { username } });
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = jwt.sign({ id: user.id, role: user.role }, jwtSecret, { expiresIn: '7d' });
  return res.json({ token, user: { id: user.id, username: user.username, role: user.role } });
});

export default router;


