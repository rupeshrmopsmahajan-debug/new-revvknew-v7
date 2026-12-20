import { prisma } from '@/lib/prisma';

// Flatten the Json `data` column into the top-level object so components
// can read tool.info, tool.image, tool.calculator, etc. directly.
const flatten = ({ id, slug, name, category, data }) => ({
  id,
  slug,
  name,
  category,
  ...data,
});

export async function getAllTools() {
  const rows = await prisma.tools.findMany({ orderBy: { name: 'asc' } });
  return rows.map(flatten);
}

export async function getTool(slug) {
  const row = await prisma.tools.findUnique({ where: { slug } });
  return row ? flatten(row) : null;
}

export async function getRelatedTools(category, slug, limit = 3) {
  const same = await prisma.tools.findMany({
    where: { category, NOT: { slug } },
    orderBy: { name: 'asc' },
    take: limit,
  });

  // Not enough in the same category? Fill the rest from other categories.
  let rows = same;
  if (same.length < limit) {
    const extra = await prisma.tools.findMany({
      where: { category: { not: category } },
      orderBy: { name: 'asc' },
      take: limit - same.length,
    });
    rows = [...same, ...extra];
  }

  return rows.map(flatten);
}
