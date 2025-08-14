'use client';
import { useEffect, useState, useRef } from 'react';

export default function ActiveLog({ alert }: { alert: any }) {
  const [logs, setLogs] = useState<string[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const msg = alert 
