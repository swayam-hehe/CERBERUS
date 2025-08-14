'use client';
import { useEffect, useState, useRef } from 'react';

export default function ActiveLog({ alert }: { alert: any }) {
  const [logs, setLogs] = useState<string[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const msg = alert 
        ? `>>> CRITICAL_ENTROPY_DETECTED: [TERMINATING_PID]` 
        : `RSA_VAULT::INTEGRITY_CHECK_PASS`;
      
      // FIX: Removed the backslash so the variable actually prints
      setLogs(prev => [...prev.slice(-12), `[${new Date().toLocaleTimeString()}] ${msg}`]);
    }, 900);
    return () => clearInterval(interval);
  }, [alert]);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [logs]);
