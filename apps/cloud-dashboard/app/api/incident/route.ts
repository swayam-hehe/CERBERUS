import { NextResponse } from 'next/server';
import Pusher from 'pusher';

export async function POST(req: Request) {
  const auth = req.headers.get('x-agent-secret');
  if (auth !== process.env.AGENT_SECRET_TOKEN) {
    return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
