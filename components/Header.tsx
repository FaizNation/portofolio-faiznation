import Link from "next/link";
import Image from "next/image";
import { Instagram, Linkedin, Github } from "lucide-react";
import profilePhoto from "@/public/img/foto-profile.webp";

// shortcut: angka followers LinkedIn & Instagram masih placeholder, sesuaikan di sini
const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/fadly-fais-fajarruddin/", followers: "1K", Icon: Linkedin },
  { label: "Instagram", href: "https://www.instagram.com/faiz_natioon/", followers: "559", Icon: Instagram },
  { label: "GitHub", href: "https://github.com/FaizNation", followers: "68", Icon: Github },
];

export default function Header() {
  return (
    <div className="flex items-start gap-3">
      <Image
        src={profilePhoto}
        alt="Fadly Fais Fajarudin"
        width={56}
        height={56}
        priority
        className="h-14 w-14 shrink-0 rounded-full object-cover"
      />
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
          {socials.map(({ label, href, followers, Icon }) => (
            <Link
              key={label}
              href={href}
              target="_blank"
              aria-label={`${label}: ${followers}`}
              className="flex items-center gap-1.5 rounded-full bg-gray-100 dark:bg-gray-900 px-3 py-1 text-xs text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{followers}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
