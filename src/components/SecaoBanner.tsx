import Image from "next/image";

export default function SecaoBanner() {
  return (
    <section className="w-full h-[90vh] min-h-[540px] flex flex-col lg:flex-row bg-[#fafbfc] transition-colors duration-300">
      <div className="relative w-full h-[46%] lg:h-full lg:w-1/2 overflow-hidden">
        <Image
          src="/banner.jpg"
          alt="Equipe de branding e design digital analisando paletas de cores"
          fill
          preload
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-center"
        />
      </div>

      <div className="w-full h-[54%] lg:h-full lg:w-1/2 flex items-center justify-center lg:justify-start px-6 sm:px-10 lg:px-8 xl:px-14 bg-[#fafbfc]">
        <div className="flex flex-col gap-1.5 max-w-xl w-full text-left">
          <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-[#022144]">
            BRANDING / UI / UX / TECNOLOGIA
          </p>
          <h1 className="text-[28px] sm:text-4xl lg:text-[38px] xl:text-[50px] leading-[1.15] text-[#022144]">
            <span className="block font-normal">Agência de Branding</span>
            <span className="block font-bold">e design digital</span>
          </h1>
        </div>
      </div>
    </section>
  );
}
