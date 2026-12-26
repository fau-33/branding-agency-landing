export interface CardProps {
  periodo: string;
  titulo: string;
  empresa: string;
  descricao: string;
  isDark?: boolean;
}

export default function Card({
  periodo,
  titulo,
  empresa,
  descricao,
  isDark = false,
}: CardProps) {
  return (
    <article
      className={`group w-full max-w-[300px] sm:w-[300px] px-[30px] py-[70px] flex flex-col gap-[20px] text-left border transition-colors duration-300 hover:bg-[#feb633] hover:border-[#feb633] dark:hover:bg-[#feb633] dark:hover:border-[#feb633] ${
        isDark
          ? "bg-[#393838] border-[#747272]/40 text-[#CCCCCC]"
          : "bg-[#f6f8fc] border-[#CCCCCC]/50 text-[#8a8fa3] dark:bg-[#393838] dark:border-[#747272]/40 dark:text-[#CCCCCC]"
      }`}
    >
      <div className="flex flex-col gap-1">
        <span
          className={`text-xs uppercase tracking-wide transition-colors duration-300 group-hover:text-[#32333c] ${
            isDark ? "text-[#CCCCCC]" : "text-[#8a8fa3] dark:text-[#CCCCCC]"
          }`}
        >
          {periodo}
        </span>

        <h3
          className={`text-xl font-bold leading-snug transition-colors duration-300 group-hover:text-[#32333c] ${
            isDark ? "text-white" : "text-[#32333c] dark:text-white"
          }`}
        >
          {titulo}
        </h3>

        <small
          className={`text-xs italic transition-colors duration-300 group-hover:text-[#32333c] ${
            isDark ? "text-[#CCCCCC]" : "text-[#8a8fa3] dark:text-[#CCCCCC]"
          }`}
        >
          {empresa}
        </small>
      </div>

      <p
        className={`text-sm leading-relaxed transition-colors duration-300 group-hover:text-[#32333c] ${
          isDark ? "text-[#CCCCCC]" : "text-[#8a8fa3] dark:text-[#CCCCCC]"
        }`}
      >
        {descricao}
      </p>
    </article>
  );
}
