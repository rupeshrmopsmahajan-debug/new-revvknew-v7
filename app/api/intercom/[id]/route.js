import { advance, confirmBooking } from '@/features/intercom/flow';
import { findVisitor, readValue, reply, toClient, withMessages } from '@/features/intercom/server';
import { prisma } from '@/lib/prisma';

const MAX_MESSAGES = 200;

async function load(request, params) {
  const { id } = await params;
  const visitor = await findVisitor(request);
  if (!visitor) return {};

  const conversation = await prisma.chatConversation.findFirst({
    where: { id, visitorId: visitor.id },
    include: withMessages,
  });
  return { visitor, conversation };
}

const notFound = () => reply({ success: false, message: 'Conversation not found' }, 404);

export async function GET(request, { params }) {
  try {
    const { conversation } = await load(request, params);
    if (!conversation) return notFound();
    return reply({ success: true, conversation: toClient(conversation) });
  } catch (error) {
    console.error(error);
    return reply({ success: false, message: 'Could not load the conversation' }, 500);
  }
}

export async function POST(request, { params }) {
  try {
    const { visitor, conversation } = await load(request, params);
    if (!conversation) return notFound();

    const { value, event } = await readValue(request);
    const booked = event === 'booked';
    const next = booked
      ? confirmBooking(conversation.step, conversation.data)
      : value && advance(conversation.step, conversation.data, value);

    if (!next) return reply({ success: false, message: 'Nothing to send' }, 400);
    if (conversation.messages.length >= MAX_MESSAGES) {
      return reply({ success: false, message: 'This chat is full. Please start a new one.' }, 429);
    }

    const messages = booked ? [] : [{ role: 'user', text: value }];
    messages.push({ role: 'bot', text: next.reply });

    const [updated] = await prisma.$transaction([
      prisma.chatConversation.update({
        where: { id: conversation.id },
        data: { step: next.step, data: next.data, messages: { create: messages } },
        include: withMessages,
      }),
      prisma.chatVisitor.update({
        where: { id: visitor.id },
        data: { name: next.data.name?.slice(0, 80), email: next.data.email?.slice(0, 254) },
      }),
    ]);

    return reply({ success: true, conversation: toClient(updated) });
  } catch (error) {
    console.error(error);
    return reply({ success: false, message: 'Message not sent. Please try again.' }, 500);
  }
}
