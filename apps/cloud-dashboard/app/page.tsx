'use client';
import { useRouter } from 'next/navigation';

export default function Landing() {
  const router = useRouter();
  const initializeLink = async () => {
    const audio = new Audio('/alerts.mp3');
    audio.play().catch(() => {});
