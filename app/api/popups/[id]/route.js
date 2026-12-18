import { NextResponse } from 'next/server';
import { isAdmin, parsePopup } from '@/features/popup/popup';
import { prisma } from '@/lib/prisma';

const reply = (body, status = 200) => NextResponse.json(body, { status });

export async function PATCH(request, { params }) {
  if (!isAdmin(request)) return reply({ success: false, message: 'Unauthorized' }, 401);

  const { id } = await params;
  const body = await request.json().catch(() => null);
  const { data, error } = parsePopup(body, { partial: true });
  if (error) return reply({ success: false, message: error }, 400);

  try {
    const popup = await prisma.popup.update({ where: { id }, data });
    return reply({ success: true, data: popup });
  } catch (err) {
    if (err.code === 'P2025') return reply({ success: false, message: 'Popup not found' }, 404);
    console.error(err);
    return reply({ success: false, message: 'Failed to update popup' }, 500);
  }
}
