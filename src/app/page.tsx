"use client";

import { useEffect, useSyncExternalStore } from "react";
import Rodape from "@/components/Rodape";
import SecaoBanner from "@/components/SecaoBanner";
import SecaoExperienciaTrabalho from "@/components/SecaoExperienciaTrabalho";
import Topo from "@/components/Topo";

const THEME_STORAGE_KEY = "theme";
const THEME_CHANGE_EVENT = "branding-agency-theme-change";

function getClientThemeSnapshot(): boolean {
  const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (savedTheme === "dark") return true;
  if (savedTheme === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function getServerThemeSnapshot(): boolean {
  return false;
}

function subscribeToTheme(callback: () => void): () => void {
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === THEME_STORAGE_KEY) {
      callback();
    }
  };

  window.addEventListener("storage", handleStorage);
  window.addEventListener(THEME_CHANGE_EVENT, callback);
  mediaQuery.addEventListener("change", callback);

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(THEME_CHANGE_EVENT, callback);
    mediaQuery.removeEventListener("change", callback);
  };
}

export default function Home() {
  const isDark = useSyncExternalStore(
    subscribeToTheme,
    getClientThemeSnapshot,
    getServerThemeSnapshot,
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const handleToggleTheme = () => {
    const nextTheme = isDark ? "light" : "dark";
    window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  };

  return (
    <div
      className={`min-h-screen w-full flex flex-col overflow-x-hidden transition-colors duration-300 ${
        isDark
          ? "dark bg-[#252525] text-[#CCCCCC]"
          : "bg-[#FFFFFF] text-[#32333c] dark:bg-[#252525] dark:text-[#CCCCCC]"
      }`}
    >
      <Topo isDark={isDark} onToggleTheme={handleToggleTheme} />
      <main className="w-full flex-1 flex flex-col">
        <SecaoBanner isDark={isDark} />
        <SecaoExperienciaTrabalho isDark={isDark} />
      </main>
      <Rodape isDark={isDark} />
    </div>
  );
}
