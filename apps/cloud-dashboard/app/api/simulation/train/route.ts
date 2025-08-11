import { sql } from '@vercel/postgres';
import { NextResponse } from 'next/server';

export async function POST() {
  try {
    const entropy = Math.random() * (3.8 - 3.2) + 3.2;
    await sql`
      INSERT INTO file_history (timestamp, file_path, entropy_score, is_anomaly)
