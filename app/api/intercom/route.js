import { advance, STEPS, textOf } from '@/features/intercom/flow';
import {
  findVisitor,
  readValue,
  reply,
  setVisitorCookie,
  toClient,
  withMessages,
} from '@/features/intercom/server';
import { prisma } from '@/lib/prisma';

const MAX_CONVERSATIONS = 30;
const clean = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '') || null;

export async function GET(request) {
  try {
    const visitor = await findVisitor(request);
    if (!visitor) return reply({ success: true, visitor: null, conversations: [] });

    const rows = await prisma.chatConversation.findMany({
      where: { visitorId: visitor.id },
      orderBy: { updatedAt: 'desc' },
      take: MAX_CONVERSATIONS,
      include: { messages: { orderBy: { id: 'desc' }, take: 1 } },
    });

    return reply({
      success: true,
      visitor: { name: visitor.name, email: visitor.email },
      conversations: rows.map((row) => ({
        id: row.id,
        updatedAt: row.updatedAt,
        preview: row.messages[0]?.text ?? '',
      })),
    });
  } catch (error) {
    console.error(error);
    return reply({ success: false, message: 'Could not load the chat' }, 500);
  }
}

export async function POST(request) {
  try {
    const { value, user } = await readValue(request);
    const known = { name: clean(user?.name, 80), email: clean(user?.email, 254) };

    let visitor = await findVisitor(request);
    const isNew = !visitor;

    if (isNew) {
      const ipAddress = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || null;
      visitor = await prisma.chatVisitor.create({
        data: { token: crypto.randomUUID(), ...known, ipAddress },
      });
    } else if (
      (await prisma.chatConversation.count({ where: { visitorId: visitor.id } })) >=
      MAX_CONVERSATIONS
    ) {
      return reply({ success: false, message: 'Please continue an existing conversation' }, 429);
    }

    let data = {};
    const name = visitor.name ?? known.name;
    const email = visitor.email ?? known.email;
    if (name) data.name = name;
    if (email) data.email = email;

    let step = 'start';
    const messages = [{ role: 'bot', text: textOf('start', data) }];

    if (value) {
      const next = advance(step, data, value);
      ({ step, data } = next);
      messages.push({ role: 'user', text: value }, { role: 'bot', text: next.reply });
    }

    const conversation = await prisma.chatConversation.create({
      data: {
        visitorId: visitor.id,
        step: STEPS[step] ? step : 'start',
        data,
        messages: { create: messages },
      },
      include: withMessages,
    });

    const response = reply({ success: true, conversation: toClient(conversation) }, 201);
    if (isNew) setVisitorCookie(response, visitor.token);
    return response;
  } catch (error) {
    console.error(error);
    return reply({ success: false, message: 'Could not start the chat' }, 500);
  }
}
