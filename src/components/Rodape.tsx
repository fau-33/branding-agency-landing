import {
  FaBehance,
  FaDribbble,
  FaFacebookF,
  FaGooglePlusG,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

export interface RodapeProps {
  isDark?: boolean;
  autor?: string;
  portfolioUrl?: string;
}

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    bgClass: "bg-[#1877F2]",
    icon: FaFacebookF,
  },
  {
    name: "X",
    href: "https://x.com",
    bgClass: "bg-[#111111] border border-[#747272]/40",
    icon: FaXTwitter,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    bgClass: "bg-[#0A66C2]",
    icon: FaLinkedinIn,
  },
  {
    name: "Dribbble",
    href: "https://dribbble.com",
    bgClass: "bg-[#EA4C89]",
    icon: FaDribbble,
  },
  {
    name: "Behance",
    href: "https://behance.net",
    bgClass: "bg-[#1769FF]",
    icon: FaBehance,
  },
  {
    name: "Google+",
    href: "https://plus.google.com",
    bgClass: "bg-[#DB4437]",
    icon: FaGooglePlusG,
  },
] as const;

export default function Rodape({
  isDark = false,
  autor = "Flávio Félix",
  portfolioUrl = "https://portfolio-flavio-phi.vercel.app/",
}: RodapeProps) {
  return (
    <footer
      id="contato"
      className={`w-full scroll-mt-[10vh] flex flex-col items-center transition-colors duration-300 ${
        isDark
          ? "bg-[#252525] text-[#CCCCCC]"
          : "bg-[#FFFFFF] text-[#8a8fa3] dark:bg-[#252525] dark:text-[#CCCCCC]"
      }`}
    >
      <div className="w-full max-w-[1024px] px-[20px] pt-[80px] pb-[60px] flex flex-col items-center text-center gap-6">
        <span
          className="text-[#feb633] font-bold text-4xl tracking-tight leading-none select-none"
          aria-label="M. Agência de Branding"
        >
          M.
        </span>

        <p
          className={`max-w-[600px] text-sm sm:text-base leading-relaxed ${
            isDark ? "text-[#CCCCCC]" : "text-[#8a8fa3] dark:text-[#CCCCCC]"
          }`}
        >
          Ajudamos a criar uma personalidade digital construindo sua marca no
          ambiente online utilizando estratégias, ferramentas e tecnologias
          personalizadas.
        </p>

        <nav
          aria-label="Redes sociais"
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2"
        >
          {SOCIAL_LINKS.map(({ name, href, bgClass, icon: Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className={`w-11 h-11 rounded-full flex items-center justify-center text-white shadow-sm transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#feb633] ${bgClass}`}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>

      <div
        className={`w-full py-5 px-[20px] text-center text-xs sm:text-sm border-t transition-colors duration-300 ${
          isDark
            ? "border-[#747272]/30 text-[#CCCCCC]"
            : "border-[#CCCCCC]/40 text-[#8a8fa3] dark:border-[#747272]/30 dark:text-[#CCCCCC]"
        }`}
      >
        <p>
          Copyright 2022 &copy;{" "}
          <a
            href={portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#feb633] font-medium hover:underline underline-offset-4 transition-opacity hover:opacity-90"
          >
            {autor}
          </a>
        </p>
      </div>
    </footer>
  );
}
