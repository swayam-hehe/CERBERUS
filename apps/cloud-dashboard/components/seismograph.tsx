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
    };
    
    // Return history + the spike
    return [...history, attackPoint];
  }, [history, alert]);

  // Calculate SVG points based on the new combined data
  const points = visualData.length > 1 
    ? visualData.map((d, i) => {
        const x = (i / (visualData.length - 1)) * 100;
        const y = 100 - (d.entropy / 8) * 100; // Map 0-8 entropy to 0-100 height
        return `${x},${y}`;
      }).join(' ')
