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
