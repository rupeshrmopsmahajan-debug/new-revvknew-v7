import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getClientIp } from '@/lib/client-ip';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(data, status = 200) {
  return NextResponse.json(data, { status });
}

function text(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

export async function POST(request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') {
    return json({ success: false, message: 'Invalid request.' }, 400);
  }

  const email = text(body.email, 254).toLowerCase();
  const jobTitle = text(body.jobTitle, 120) || null;

  if (!email) {
    return json({ success: false, message: 'Please enter your email.' }, 400);
  }

  if (!EMAIL_REGEX.test(email)) {
    return json({ success: false, message: 'Please enter a valid email.' }, 400);
  }

  const ipAddress = getClientIp(request) || null;

  try {
    const entry = await prisma.servicePageLead.create({
      data: { email, jobTitle, ipAddress },
      select: { id: true },
    });

    return json({ success: true, id: entry.id }, 201);
  } catch (error) {
    console.error('Service Page Lead POST failed:', error);
    return json({ success: false, message: 'Could not save your request.' }, 500);
  }
}
