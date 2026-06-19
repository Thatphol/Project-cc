"use client";

import { useEffect, useState } from "react";

type RemainingTime = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
  isValid: boolean;
};

function getRemaining(targetDateTime: string): RemainingTime {
  const target = new Date(targetDateTime).getTime();

  if (Number.isNaN(target)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false, isValid: false };
  }

  const diff = target - Date.now();

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true, isValid: true };
  }

  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1_000) % 60),
    isPast: false,
    isValid: true
  };
}

export function EventCountdown({ eventDate, eventTime }: { eventDate: string; eventTime: string }) {
  const targetDateTime = `${eventDate}T${eventTime || "00:00"}`;
  const [remaining, setRemaining] = useState(() => getRemaining(targetDateTime));

  useEffect(() => {
    const timer = window.setInterval(() => setRemaining(getRemaining(targetDateTime)), 1000);

    return () => window.clearInterval(timer);
  }, [targetDateTime]);

  if (!remaining.isValid) {
    return <p className="text-sm text-zinc-400">Event date is not ready yet.</p>;
  }

  if (remaining.isPast) {
    return <p className="text-sm font-semibold text-coral">The event time has arrived.</p>;
  }

  return (
    <div className="grid grid-cols-4 gap-2">
      <CountdownUnit label="Days" value={remaining.days} />
      <CountdownUnit label="Hours" value={remaining.hours} />
      <CountdownUnit label="Min" value={remaining.minutes} />
      <CountdownUnit label="Sec" value={remaining.seconds} />
    </div>
  );
}

function CountdownUnit({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/5 px-2 py-3 text-center">
      <div className="text-2xl font-semibold tabular-nums">{String(value).padStart(2, "0")}</div>
      <div className="mt-1 text-[11px] uppercase tracking-[0.14em] text-zinc-500">{label}</div>
    </div>
  );
}
