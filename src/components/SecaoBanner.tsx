import Image from "next/image";

export default function SecaoBanner() {
  return (
    <section className="w-full h-[90vh] min-h-[540px] flex flex-col md:flex-row bg-[#fafbfc] transition-colors duration-300">
      <div className="relative w-full h-[45%] md:h-full md:w-1/2 overflow-hidden">
        <Image
          src="/banner.jpg"
          alt="Equipe de branding e design digital analisando paletas de cores"
          fill
          preload
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-center"
        />
      </div>

      <div className="w-full h-[55%] md:h-full md:w-1/2 flex items-center px-6 sm:px-10 md:px-8 lg:px-12 bg-[#fafbfc]">
        <div className="flex flex-col gap-1.5 max-w-xl">
          <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-[#022144]">
            BRANDING / UI / UX / TECNOLOGIA
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-[50px] leading-[1.15] text-[#022144]">
            <span className="block font-normal">Agência de Branding</span>
            <span className="block font-bold">e design digital</span>
          </h1>
        </div>
      </div>
    </section>
  );
}
