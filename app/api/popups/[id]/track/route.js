import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const COUNTERS = { view: 'viewCount', click: 'clickCount', close: 'closeCount' };

export async function POST(request, { params }) {
  const { id } = await params;
  const { event } = (await request.json().catch(() => null)) ?? {};

  if (!Object.hasOwn(COUNTERS, event)) {
    return NextResponse.json({ success: false, message: 'Invalid event' }, { status: 400 });
  }

  try {
    await prisma.popup.updateMany({
      where: { id, isActive: true },
      data: { [COUNTERS[event]]: { increment: 1 } },
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
