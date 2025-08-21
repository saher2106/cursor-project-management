"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const zod_1 = require("zod");
const prisma_1 = require("../prisma");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
const projectSchema = zod_1.z.object({
    type: zod_1.z.string().min(1),
    title: zod_1.z.string().min(1),
    description: zod_1.z.string().min(1),
    startDate: zod_1.z.string().transform((v) => new Date(v)),
    endDate: zod_1.z.string().transform((v) => new Date(v)),
    quota: zod_1.z.number().int().nonnegative(),
    address: zod_1.z.string().min(1),
    longitude: zod_1.z.number(),
    latitude: zod_1.z.number(),
});
router.get('/', auth_1.requireAuth, async (_req, res) => {
    const projects = await prisma_1.prisma.project.findMany({ orderBy: { id: 'desc' } });
    res.json(projects);
});
router.get('/:id', auth_1.requireAuth, async (req, res) => {
    const id = Number(req.params.id);
    const project = await prisma_1.prisma.project.findUnique({ where: { id } });
    if (!project)
        return res.status(404).json({ error: 'Not found' });
    res.json(project);
});
router.post('/', auth_1.requireAuth, auth_1.requireAdmin, async (req, res) => {
    const parse = projectSchema.safeParse(req.body);
    if (!parse.success)
        return res.status(400).json({ error: parse.error.flatten() });
    const created = await prisma_1.prisma.project.create({ data: parse.data });
    res.status(201).json(created);
});
router.put('/:id', auth_1.requireAuth, auth_1.requireAdmin, async (req, res) => {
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
    if (!parse.success)
        return res.status(400).json({ error: parse.error.flatten() });
    try {
        const updated = await prisma_1.prisma.project.update({ where: { id }, data: parse.data });
        res.json(updated);
    }
    catch {
        res.status(404).json({ error: 'Not found' });
    }
});
router.delete('/:id', auth_1.requireAuth, auth_1.requireAdmin, async (req, res) => {
    const id = Number(req.params.id);
    try {
        await prisma_1.prisma.project.delete({ where: { id } });
        res.status(204).send();
    }
    catch {
        res.status(404).json({ error: 'Not found' });
    }
});
exports.default = router;
//# sourceMappingURL=projects.js.map