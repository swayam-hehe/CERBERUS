'use client';

export default function SimulationDeck({ onRefresh }: { onRefresh: () => void }) {
  const train = async () => { 
    await fetch('/api/simulation/train', { method: 'POST' });
    onRefresh(); 
  };
  
