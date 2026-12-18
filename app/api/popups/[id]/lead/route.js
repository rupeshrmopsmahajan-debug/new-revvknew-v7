import { NextResponse } from 'next/server';
import { getClientIp } from '@/lib/client-ip';
import { prisma } from '@/lib/prisma';

const reply = (body, status = 200) => NextResponse.json(body, { status });
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request, { params }) {
  const { id } = await params;
  const body = await request.json().catch(() => null);
  const email = String(body?.email ?? '')
    .trim()
    .toLowerCase();
  const role = String(body?.role ?? '').trim();

  if (!EMAIL.test(email) || email.length > 254 || !role || role.length > 50) {
    return reply({ success: false, message: 'Enter a valid email and role' }, 400);
  }

  try {
    const popup = await prisma.popup.findFirst({ where: { id, isActive: true, hasForm: true } });
    if (!popup) return reply({ success: false, message: 'Popup not found' }, 404);

    await prisma.$transaction([
      prisma.popupLead.create({
        data: { popupId: id, email, role, ipAddress: getClientIp(request) },
      }),
      prisma.popup.update({ where: { id }, data: { leadCount: { increment: 1 } } }),
    ]);
    return reply({ success: true }, 201);
  } catch (error) {
    if (error.code === 'P2002') return reply({ success: true }); // already signed up
    console.error(error);
    return reply({ success: false, message: 'Something went wrong' }, 500);
  }
}
