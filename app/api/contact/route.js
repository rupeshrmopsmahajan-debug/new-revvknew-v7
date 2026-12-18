import { NextResponse } from 'next/server';
import { parseContact } from '@/components/contact/contact';
import { prisma } from '@/lib/prisma';
// import { enqueueEmail } from '@/features/email/queue';
// import { EMAIL_TYPES } from '@/features/email/constants';
import { getClientIp } from '@/lib/client-ip';

const reply = (body, status = 200) => NextResponse.json(body, { status });

// const withTimeout = (promise, ms = 3000) =>
//   Promise.race([
//     promise,
//     new Promise((_, reject) => setTimeout(() => reject(new Error('Queue timeout')), ms)),
//   ]);

export async function POST(request) {
  const body = await request.json().catch(() => null);

  if (body?.website) return reply({ success: true });

  const { data, error } = parseContact(body);
  if (error) return reply({ success: false, message: error }, 400);

  const ipAddress = getClientIp(request);

  try {
    const { id } = await prisma.contactUs.create({
      data: {
        ...data,
        services: JSON.stringify(data.services),
        ipAddress,
      },
    });

    // try {
    //   await withTimeout(
    //     enqueueEmail(EMAIL_TYPES.CONTACT_FORM, {
    //       id,
    //       firstName: data.firstName,
    //       lastName: data.lastName,
    //       email: data.email,
    //       phone: data.phone,
    //       company: data.company,
    //       message: data.message,
    //       services: data.services,
    //       ipAddress,
    //     }),
    //   );
    // } catch (mailErr) {
    //   console.error('Email enqueue failed (lead is saved):', mailErr);
    // }
    return reply({ success: true, id }, 201);
  } catch (err) {
    console.error('Contact submission failed:', err);
    return reply({ success: false, message: 'Could not submit your inquiry' }, 500);
  }
}
