"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma_1 = require("./prisma");
async function main() {
    const adminPasswordHash = await bcryptjs_1.default.hash('Admin@123', 10);
    await prisma_1.prisma.user.upsert({
        where: { username: 'admin' },
        create: {
            tcNo: '00000000000',
            name: 'Admin',
            surname: 'User',
            birthDate: new Date('1990-01-01'),
            email: 'admin@projectzen.local',
            username: 'admin',
            passwordHash: adminPasswordHash,
            role: 'ADMIN',
        },
        update: {},
    });
    const now = new Date();
    const inTwoWeeks = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);
    const sampleProjects = [
        {
            type: 'Educational',
            title: 'Learn AI/ML',
            description: 'Technology skill development initiative in AI/ML.',
            startDate: now,
            endDate: inTwoWeeks,
            quota: 20,
            address: '123 Tech Ave, Innovation City',
            longitude: -122.4194,
            latitude: 37.7749,
        },
        {
            type: 'Skill Development',
            title: 'Cooking Workshop',
            description: 'Hands-on cooking workshop for beginners.',
            startDate: now,
            endDate: inTwoWeeks,
            quota: 12,
            address: '45 Culinary St, Foodtown',
            longitude: -73.935242,
            latitude: 40.73061,
        },
        {
            type: 'Academic',
            title: 'Mathify',
            description: 'Interactive math learning project.',
            startDate: now,
            endDate: inTwoWeeks,
            quota: 30,
            address: '10 Number Ln, Algebra City',
            longitude: -0.1278,
            latitude: 51.5074,
        },
    ];
    for (const p of sampleProjects) {
        await prisma_1.prisma.project.upsert({
            where: { title: p.title },
            create: p,
            update: {},
        });
    }
}
main()
    .then(() => process.exit(0))
    .catch((e) => {
    // eslint-disable-next-line no-console
    console.error(e);
    process.exit(1);
});
//# sourceMappingURL=seed.js.map