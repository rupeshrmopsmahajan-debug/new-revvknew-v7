import { NextResponse } from 'next/server';
import { parsePopup } from '@/features/popup/popup';
import { prisma } from '@/lib/prisma';

const reply = (body, status = 200) => NextResponse.json(body, { status });

export async function GET() {
  try {
    const popups = await prisma.popup.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
      select: {
        id: true,
        title: true,
        description: true,
        imageUrl: true,
        redirectUrl: true,
        size: true,
        hasForm: true,
        delaySeconds: true,
      },
    });
    return reply({ success: true, data: popups });
  } catch (error) {
    console.error(error);
    return reply({ success: false, message: 'Failed to fetch popups' }, 500);
  }
}

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const parsed = (Array.isArray(body) ? body : [body]).map((item) => parsePopup(item));
  const invalid = parsed.find((p) => p.error);

  if (!parsed.length || invalid) {
    return reply({ success: false, message: invalid?.error ?? 'No banners sent' }, 400);
  }

  try {
    const created = await prisma.$transaction(
      parsed.map(({ data }) => prisma.popup.create({ data })),
    );
    return reply({ success: true, data: created }, 201);
  } catch (error) {
    console.error(error);
    return reply({ success: false, message: 'Failed to create popups' }, 500);
  }
}
