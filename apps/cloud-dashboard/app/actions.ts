'use server';

export async function triggerSimulation() {
  const baseUrl = 'https://cerberus-rust.vercel.app';
  await fetch(`${baseUrl}/api/incident`, {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json', 
      'x-agent-secret': process.env.AGENT_SECRET_TOKEN! 
    },
