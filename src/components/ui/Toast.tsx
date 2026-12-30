"use client";

import { useEffect, useEffectEvent } from "react";

export default function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  const close = useEffectEvent(onClose);
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => close(), 4000);
    return () => clearTimeout(timer);
  }, [message]);
  if (!message) return null;
  return (
    <div role="status" className="fixed bottom-4 right-4 z-[60] max-w-xs rounded-lg bg-slate-900 px-4 py-3 text-sm text-white shadow-lg">
      {message}
    </div>
  );
}
