"use client";

import { useSyncExternalStore, type CSSProperties } from "react";

const branches = [..."子丑寅卯辰巳午未申酉戌亥"];

// Use the device clock, as the app's 时辰 widget does. No birth data or location is requested.
function localHour() {
  return Math.floor(((new Date().getHours() + 1) % 24) / 2);
}

function subscribe(update: () => void) {
  const timer = window.setInterval(update, 60_000);
  document.addEventListener("visibilitychange", update);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener("visibilitychange", update);
  };
}

export function useLocalBranch() {
  const hour = useSyncExternalStore(subscribe, localHour, () => -1);
  return branches[hour];
}

export function HourRing({ current }: { current?: string }) {
  return (
    <div className="hours" aria-hidden="true">
      {branches.map((name, i) => (
        <span
          key={name}
          data-current={name === current}
          style={{ "--hour": i * 30 + "deg" } as CSSProperties}
        >
          {name}
        </span>
      ))}
    </div>
  );
}
