import { NextResponse } from 'next/server';
import { prisma } from '../../lib/prisma';
import { promptOf } from './flow';

const COOKIE = 'rk_chat';

export const reply = (body, status = 200) => NextResponse.json(body, { status });

export function findVisitor(request) {
  const token = request.cookies.get(COOKIE)?.value;
  return token ? prisma.chatVisitor.findUnique({ where: { token } }) : null;
}

export function setVisitorCookie(response, token) {
  response.cookies.set(COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 365,
    path: '/',
  });
}

export const withMessages = { messages: { orderBy: { id: 'asc' } } };

export const toClient = (conversation) => ({
  id: conversation.id,
  createdAt: conversation.createdAt,
  updatedAt: conversation.updatedAt,
  messages: conversation.messages.map(({ id, role, text, createdAt }) => ({
    id,
    role,
    text,
    createdAt,
  })),
  prompt: promptOf(conversation.step),
});

export async function readValue(request) {
  const body = (await request.json().catch(() => null)) ?? {};
  const value = typeof body.value === 'string' ? body.value.trim().slice(0, 1000) : '';
  return { ...body, value };
}
