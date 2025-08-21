import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../prisma';
import { requireAuth, requireAdmin, AuthRequest } from '../middleware/auth';

const router = Router();

const projectSchema = z.object({
  type: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  startDate: z.string().transform((v) => new Date(v)),
  endDate: z.string().transform((v) => new Date(v)),
  quota: z.number().int().nonnegative(),
  address: z.string().min(1),
  longitude: z.number(),
  latitude: z.number(),
});

router.get('/', requireAuth, async (_req, res) => {
  const projects = await prisma.project.findMany({ orderBy: { id: 'asc' } });
  res.json(projects);
});

router.get('/:id', requireAuth, async (req, res) => {
  const id = Number(req.params.id);
  const project = await prisma.project.findUnique({ where: { id } });
  if (!project) return res.status(404).json({ error: 'Not found' });
  res.json(project);
});

router.post('/', requireAuth, requireAdmin, async (req: AuthRequest, res) => {
  const parse = projectSchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: parse.error.flatten() });
  const created = await prisma.project.create({ data: parse.data });
  res.status(201).json(created);
});

router.put('/:id', requireAuth, requireAdmin, async (req, res) => {
  const id = Number(req.params.id);
  const parse = projectSchema.partial().transform((v) => ({
    type: v.type ?? undefined,
    title: v.title ?? undefined,
    description: v.description ?? undefined,
    startDate: v.startDate ?? undefined,
    endDate: v.endDate ?? undefined,
    quota: v.quota ?? undefined,
    address: v.address ?? undefined,
    longitude: v.longitude ?? undefined,
    latitude: v.latitude ?? undefined,
  })).safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: parse.error.flatten() });
  try {
    const updated = await prisma.project.update({ where: { id }, data: parse.data as any });
    res.json(updated);
  } catch {
    res.status(404).json({ error: 'Not found' });
  }
});

router.delete('/:id', requireAuth, requireAdmin, async (req, res) => {
  const id = Number(req.params.id);
  try {
    await prisma.project.delete({ where: { id } });
    res.status(204).send();
  } catch {
    res.status(404).json({ error: 'Not found' });
  }
});

export default router;


