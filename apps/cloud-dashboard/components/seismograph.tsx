import { useMemo } from "react";

export default function Seismograph({ history, alert }: { history: any[], alert: any }) {
  
  // GD-03: Visual Injection Logic
  // We merge the persistent DB history with the live temporary threat
  const visualData = useMemo(() => {
    if (!alert) return history;
    
    // Create a temporary "Spike" point
    const attackPoint = {
      entropy: alert.entropyScore || 7.99, // Use the payload score or fallback to WannaCry level
      timestamp: Date.now()
