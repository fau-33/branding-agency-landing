import Card from "./Card";

export interface SecaoExperienciaTrabalhoProps {
  isDark?: boolean;
}

const EXPERIENCIAS = [
  {
    periodo: "JUNHO 2012 - 2016",
    titulo: "Web Designer",
    empresa: "Pied Piper StartUp.",
    descricao:
      "Criação de Landing pages, sites institucionais e E-commerces completamente personalizados e otimizados para buscadores",
  },
  {
    periodo: "AGOSTO 2016 - 2019",
    titulo: "Product Designer",
    empresa: "E Corp.",
    descricao:
      "Criação de modelos estratégicos de conversão identificando o cliente e mapeando toda a sua jornada de compra",
  },
  {
    periodo: "FEVEREIRO 2019 - 2021",
    titulo: "Digital Consulting",
    empresa: "Arasaka Inc.",
    descricao:
      "Consultoria em estratégias digitais para todas as etapas do ciclo do projeto, desde a definição inicial até a execução",
  },
] as const;

export default function SecaoExperienciaTrabalho({
  isDark = false,
}: SecaoExperienciaTrabalhoProps) {
  return (
    <section
      id="experiencias"
      className={`w-full scroll-mt-[10vh] px-[20px] py-[100px] flex flex-col items-center gap-[50px] transition-colors duration-300 ${
        isDark
          ? "bg-[#393838] text-[#CCCCCC]"
          : "bg-[#f6f8fc] text-[#32333c] dark:bg-[#393838] dark:text-[#CCCCCC]"
      }`}
    >
      <div className="max-w-[768px] flex flex-col items-center text-center gap-6">
        <h2
          className={`relative pb-5 text-3xl sm:text-4xl font-bold tracking-tight before:content-[''] before:absolute before:bottom-0 before:left-1/2 before:-translate-x-1/2 before:w-[100px] before:h-[4px] before:bg-[#feb633] ${
            isDark ? "text-[#CCCCCC]" : "text-[#32333c] dark:text-[#CCCCCC]"
          }`}
        >
          Experiências De Trabalho
        </h2>

        <p
          className={`text-sm sm:text-base leading-relaxed max-w-[680px] ${
            isDark ? "text-[#CCCCCC]" : "text-[#8a8fa3] dark:text-[#CCCCCC]"
          }`}
        >
          Há mais de 10 anos no mercado de Branding, Design Gráfico, Criação de
          Sites e Marketing Digital, nos empenhamos diariamente para entregar
          resultados que tragam impacto aos nossos clientes.
        </p>
      </div>

      <div className="w-full max-w-[1024px] flex flex-wrap justify-center">
        {EXPERIENCIAS.map((item) => (
          <Card
            key={`${item.periodo}-${item.titulo}`}
            periodo={item.periodo}
            titulo={item.titulo}
            empresa={item.empresa}
            descricao={item.descricao}
            isDark={isDark}
          />
        ))}
      </div>
    </section>
  );
}
