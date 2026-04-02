"use client";

import { useState } from "react";
import { Trophy, X } from "lucide-react";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="relative bg-fa-navy text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-center px-4 py-2.5 text-sm">
        <Trophy className="mr-2 h-4 w-4 shrink-0 text-fa-amber-light" />
        <span className="text-white/90">
          An award-winning English language learning app and digital assessment platform
        </span>
        <button
          onClick={() => setVisible(false)}
          className="absolute right-4 rounded p-0.5 text-white/50 transition-colors hover:text-white"
          aria-label="Dismiss"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
