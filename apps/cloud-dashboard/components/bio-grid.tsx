'use client';
import { cn } from "../lib/utils";
import { useEffect, useState } from "react";

export default function BioGrid({ active }: { active: boolean }) {
  const [curing, setCuring] = useState(false);

  useEffect(() => {
    if (!active) {
       setCuring(true); 
       setTimeout(() => setCuring(false), 2000);
    }
  }, [active]);

  return (
    <div className="relative h-full border border-[#00FF41]/30 flex items-center justify-center overflow-hidden bg-black/40">
      
      {/* Top Left Title - Slightly larger for readability */}
      <div className="absolute top-4 left-4 text-xs font-bold tracking-widest text-[#00FF41]/80 z-20">
        HOLOGRAPHIC_ENTROPY_MESH
      </div>

      {/* UPDATED: Bottom Right Status Indicator 
         - Changed text-[10px] to text-xl (Much bigger)
