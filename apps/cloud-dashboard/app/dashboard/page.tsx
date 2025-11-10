'use client';
import { useEffect, useRef, useState } from 'react';
import BioGrid from '../../components/bio-grid';
import KillCam from '../../components/kill-cam';
import Seismograph from '../../components/seismograph';
import SimulationDeck from '../../components/simulation-deck';
import ActiveLog from '../../components/active-log';
import { usePusher } from '../../hooks/use-pusher';



export default function Dashboard() {
  const pusherData = usePusher('critical-alert', 'threat-detected');
  const [alert, setAlert] = useState<any>(null);
  const [history, setHistory] = useState([]);
  const [initialized, setInitialized] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);



  const refreshHistory = async () => {
    
 
    const res = await fetch('/api/simulation/history', { cache: 'no-store' });
    const data = await res.json();
    setHistory(data);
  };

  useEffect(() => { if (initialized) refreshHistory(); }, [initialized]);

  useEffect(() => { 
    if (pusherData) {
      setAlert(pusherData);
      if (audioRef.current && initialized) { 
        audioRef.current.currentTime = 0; 
        audioRef.current.play(); 
      }
      setTimeout(() => setAlert(null), 6000);
    }
  }, [pusherData, initialized]);

  return (
    <main className={`relative h-screen w-screen p-6 transition-colors duration-1000 ${alert ? 'bg-red-950/40' : 'bg-black'}`}>
      {!initialized && (
