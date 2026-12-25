import Link from "next/link";
import { Instagram, Linkedin, Github } from "lucide-react";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/fadly-fais-fajarruddin/", Icon: Linkedin },
  { label: "Instagram", href: "https://www.instagram.com/faiz_natioon/", Icon: Instagram },
  { label: "GitHub", href: "https://github.com/FaizNation", Icon: Github },
];

export default function Header() {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gray-200 dark:bg-gray-800 text-base font-semibold text-gray-700 dark:text-gray-300">
        FF
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex flex-col">
          <h1 className="font-serif text-xl font-semibold leading-tight text-black dark:text-white">
            Fadly Fais Fajarudin
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Informatics Engineering Student · Surabaya, Indonesia
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {/* shortcut: angka 1.2K masih placeholder, ganti dengan angka asli */}
          {socials.map(({ label, href, Icon }) => (
            <Link
              key={label}
              href={href}
              target="_blank"
              aria-label={`${label}: 1.2K`}
              className="flex items-center gap-1.5 rounded-full bg-gray-100 dark:bg-gray-900 px-3 py-1 text-xs text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
            >
              <Icon className="w-3.5 h-3.5" />
              <span>1.2K</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
