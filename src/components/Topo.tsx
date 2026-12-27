"use client";

import { Moon, Sun } from "lucide-react";

export interface TopoProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Experiências", href: "#experiencias" },
  { label: "Contato", href: "#contato" },
] as const;

export default function Topo({ isDark, onToggleTheme }: TopoProps) {
  return (
    <header
      className={`sticky top-0 z-50 w-full h-[10vh] min-h-[64px] p-[20px] flex items-center justify-between gap-4 border-b backdrop-blur-md transition-colors duration-300 ${
        isDark
          ? "bg-[#252525]/85 border-white/10"
          : "bg-white/90 border-black/5 dark:bg-[#252525]/85 dark:border-white/10"
      }`}
    >
      <a
        href="#inicio"
        className="text-[#feb633] font-bold text-3xl sm:text-4xl tracking-tight leading-none select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#feb633]"
        aria-label="M. Agência de Branding — ir para o início"
      >
        M.
      </a>

      <nav
        aria-label="Navegação principal"
        className="hidden sm:flex items-center gap-6 md:gap-8"
      >
        {NAV_LINKS.map(({ label, href }) => (
          <a
            key={href}
            href={href}
            className={`text-sm font-medium tracking-wide transition-colors duration-200 hover:text-[#feb633] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#feb633] ${
              isDark ? "text-[#CCCCCC]" : "text-[#32333c]/85 dark:text-[#CCCCCC]"
            }`}
          >
            {label}
          </a>
        ))}
      </nav>

      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={isDark ? "Alternar para tema claro" : "Alternar para tema escuro"}
        aria-pressed={isDark}
        className={`w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer transition-colors duration-200 ${
          isDark
            ? "border-[#CCCCCC] text-[#feb633] hover:bg-[#393838]"
            : "border-[#747272] text-[#022144] hover:bg-[#f6f8fc] dark:border-[#CCCCCC] dark:text-[#feb633] dark:hover:bg-[#393838]"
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
