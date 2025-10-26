"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

import { buttonClasses } from "@/components/ui/button";

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = theme === "system" ? resolvedTheme : theme;

  const handleToggle = () => {
    const next = currentTheme === "dark" ? "light" : "dark";
    setTheme(next ?? "light");
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={buttonClasses({ variant: "ghost", size: "icon" })}
      aria-label="Toggle theme"
    >
      <span className="sr-only">Toggle theme</span>
      <svg
        aria-hidden
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {mounted && currentTheme === "dark" ? (
          <path
            d="M12 3a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0V4a1 1 0 0 1 1-1Zm6.66 2.34a1 1 0 0 1 0 1.41l-.7.7a1 1 0 1 1-1.42-1.41l.71-.7a1 1 0 0 1 1.41 0ZM21 11a1 1 0 1 1 0 2h-1a1 1 0 1 1 0-2h1Zm-3.34 7.66a1 1 0 0 1-1.41 0l-.7-.71a1 1 0 0 1 1.41-1.41l.7.71a1 1 0 0 1 0 1.41ZM13 19v1a1 1 0 1 1-2 0v-1a1 1 0 1 1 2 0Zm-7.66-1.34a1 1 0 0 1 0-1.41l.7-.7a1 1 0 0 1 1.42 1.41l-.71.7a1 1 0 0 1-1.41 0ZM4 11a1 1 0 1 1 0 2H3a1 1 0 0 1 0-2h1Zm2.34-7.66a1 1 0 0 1 1.41 0l.7.7A1 1 0 0 1 7.05 5.45l-.7-.71a1 1 0 0 1 0-1.41ZM12 7a5 5 0 1 1 0 10A5 5 0 0 1 12 7Z"
            fill="currentColor"
          />
        ) : (
          <path
            d="M21 12.79A9 9 0 0 1 11.21 3 7 7 0 1 0 21 12.79Z"
            fill="currentColor"
          />
        )}
      </svg>
    </button>
  );
}
