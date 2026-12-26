"use client";

import { Moon, Sun } from "lucide-react";

export interface TopoProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export default function Topo({ isDark, onToggleTheme }: TopoProps) {
  return (
    <header
      className={`sticky top-0 z-50 w-full h-[10vh] min-h-[64px] p-[20px] flex items-center justify-between border-b backdrop-blur-md transition-colors duration-300 ${
        isDark
          ? "bg-[#252525]/85 border-white/10"
          : "bg-white/90 border-black/5 dark:bg-[#252525]/85 dark:border-white/10"
      }`}
    >
      <span
        className="text-[#feb633] font-bold text-3xl sm:text-4xl tracking-tight leading-none select-none"
        aria-label="M. Agência de Branding"
      >
        M.
      </span>

      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={isDark ? "Alternar para tema claro" : "Alternar para tema escuro"}
        aria-pressed={isDark}
        className={`w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer transition-colors duration-200 ${
          isDark
            ? "border-[#CCCCCC] text-[#feb633] hover:bg-[#393838]"
            : "border-[#747272] text-[#022144] hover:bg-[#f6f8fc]"
        }`}
      >
        {isDark ? (
          <Sun className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <Moon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
        )}
      </button>
    </header>
  );
}
