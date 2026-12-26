import Image from "next/image";

export interface SecaoBannerProps {
  isDark?: boolean;
}

export default function SecaoBanner({ isDark = false }: SecaoBannerProps) {
  return (
    <section
      id="inicio"
      className={`w-full h-[90vh] min-h-[540px] scroll-mt-[10vh] flex flex-col lg:flex-row transition-colors duration-300 ${
        isDark ? "bg-[#252525]" : "bg-[#fafbfc] dark:bg-[#252525]"
      }`}
    >
      <div className="relative w-full h-[46%] lg:h-full lg:w-1/2 overflow-hidden">
        <Image
          src="/banner.jpg"
          alt="Equipe de branding e design digital analisando paletas de cores"
          fill
          preload
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-r from-[#252525]/35 via-[#252525]/25 to-[#252525]/50 transition-opacity duration-300 ${
            isDark ? "opacity-100" : "opacity-0 dark:opacity-100"
          }`}
        />
      </div>

      <div
        className={`w-full h-[54%] lg:h-full lg:w-1/2 flex items-center justify-center lg:justify-start px-6 sm:px-10 lg:px-8 xl:px-14 transition-colors duration-300 ${
          isDark ? "bg-[#252525]" : "bg-[#fafbfc] dark:bg-[#252525]"
        }`}
      >
        <div className="flex flex-col gap-1.5 max-w-xl w-full text-left">
          <p
            className={`text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
              isDark ? "text-[#CCCCCC]" : "text-[#022144] dark:text-[#CCCCCC]"
            }`}
          >
            BRANDING / UI / UX / TECNOLOGIA
          </p>
          <h1
            className={`text-[28px] sm:text-4xl lg:text-[38px] xl:text-[50px] leading-[1.15] transition-colors duration-300 ${
              isDark ? "text-[#fafbfc]" : "text-[#022144] dark:text-[#fafbfc]"
            }`}
          >
            <span className="block font-normal">Agência de Branding</span>
            <span className="block font-bold">e design digital</span>
          </h1>
        </div>
      </div>
    </section>
  );
}
