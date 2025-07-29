import Pusher from 'pusher';
import { NextResponse } from 'next/server';

export async function POST() {
  const pusher = new Pusher({
    appId: process.env.PUSHER_APP_ID!,
    key: process.env.NEXT_PUBLIC_PUSHER_KEY!,
    secret: process.env.PUSHER_SECRET!,
    cluster: process.env.PUSHER_CLUSTER || 'ap2',
    useTLS: true,
  });
  const payload = {
    machineId: 'CLOUD-SIM-NODE-01',
    fileName: 'wannacry_payload.exe',
    entropyScore: 7.992,
