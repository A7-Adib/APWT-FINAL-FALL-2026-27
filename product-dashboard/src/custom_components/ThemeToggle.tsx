"use client";

import { useSyncExternalStore } from "react";
import Button from "@/custom_components/Button";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("theme-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("theme-change", callback);
  };
}

function getSnapshot(): boolean {
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot(): boolean {
  return false;
}

export default function ThemeToggle() {
  const isDark = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  function handleToggle() {
    const nextDark = !isDark;
    document.documentElement.classList.toggle("dark", nextDark);
    window.localStorage.setItem("theme", nextDark ? "dark" : "light");
    window.dispatchEvent(new Event("theme-change"));
  }

  return (
    <Button
      variant="secondary"
      aria-pressed={isDark}
      aria-label="Toggle dark mode"
      onClick={handleToggle}
      className="px-3 py-1.5 text-xs"
    >
      {isDark ? "Light Mode" : "Dark Mode"}
    </Button>
  );
}
