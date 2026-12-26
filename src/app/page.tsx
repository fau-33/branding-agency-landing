"use client";

import { useEffect, useState } from "react";
import Rodape from "@/components/Rodape";
import SecaoBanner from "@/components/SecaoBanner";
import SecaoExperienciaTrabalho from "@/components/SecaoExperienciaTrabalho";
import Topo from "@/components/Topo";

export default function Home() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <div
      className={`min-h-screen w-full flex flex-col overflow-x-hidden transition-colors duration-300 ${
        isDark ? "dark bg-[#252525] text-[#CCCCCC]" : "bg-[#FFFFFF] text-[#32333c]"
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
