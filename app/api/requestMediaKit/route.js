import { NextResponse } from 'next/server';
import { MEDIA_KIT_TYPES } from '@/components/mediakit/mediakit';
import { prisma } from '@/lib/prisma';

const json = (body, status = 200) => NextResponse.json(body, { status });
const text = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

export async function POST(request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') {
    return json({ success: false, message: 'Invalid request.' }, 400);
  }

  const email = text(body.email, 254).toLowerCase();
  const jobTitle = text(body.jobTitle, 120) || null;
  const message = text(body.message, 2000) || null;
  const mediaKitType = body.mediaKitType;

  if (!email) {
    return json({ success: false, message: 'Please enter your email.' }, 400);
  }
  if (!MEDIA_KIT_TYPES.includes(mediaKitType)) {
    return json({ success: false, message: 'Please choose a media kit.' }, 400);
  }

  const ipAddress =
    request.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
    request.headers.get('x-real-ip') ||
    null;

  try {
    const entry = await prisma.requestMediaKit.create({
      data: { email, jobTitle, message, mediaKitType, ipAddress },
      select: { id: true },
    });
    return json({ success: true, id: entry.id }, 201);
  } catch (error) {
    console.error('requestMediaKit failed:', error);
    return json({ success: false, message: 'Could not save your request.' }, 500);
  }
}
