import Pusher from 'pusher';
import { NextResponse } from 'next/server';

export async function POST() {
  const pusher = new Pusher({
    appId: process.env.PUSHER_APP_ID!,
    key: process.env.NEXT_PUBLIC_PUSHER_KEY!,
