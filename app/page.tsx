import Link from "next/link";
import { Mail, Instagram, Linkedin, Facebook, Github } from "lucide-react";
import SkillsTabs from "@/components/SkillsTabs";
import OpenCodeUsage from "@/components/OpenCodeUsage";
import ExperienceTabs from "@/components/ExperienceTabs";
import JourneyWord from "@/components/JourneyWord";
import Header from "@/components/Header";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@radix-ui/react-hover-card";
import Image from "next/image";
import Logo from "@/public/img/logo-unesa.webp";
export const dynamic = 'force-dynamic';

export default function Home() {
  return (
    <div className="w-full max-w-3xl flex flex-col px-8 md:px-16 bg-white dark:bg-black">
      <section className="flex flex-col gap-4 py-16">
        <Header />

        <div className="flex flex-col gap-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed font-sans">
          <p>
            My name is Fadly Fais.
            I was born in karanganyar, Central Java, and I'm a 20 yo. I am a student at the {" "}
            <HoverCard>
              <HoverCardTrigger
                href="https://unesa.ac.id/"
                className="underline decoration-dashed hover:decoration-solid underline-offset-4 decoration-1 text-black dark:text-white transition-colors"
              >
                State University of Surabaya
              </HoverCardTrigger>
              <HoverCardContent className="w-sm p-4 bg-white/5 dark:bg-black/5 backdrop-blur-md border border-black/10 dark:border-white/10 rounded-xl">
                <div className="flex gap-4">
                  <div className="relative shrink-0">
                    <Image src={Logo} width={120} height={40} alt="Unesa Logo" />
                  </div>
                  <div className="flex-1">
                    <div className="space-y-1">
                      <h4 className="text-lg font-semibold text-title-50">
                        Unesa
                      </h4>
                      <p className="text-xs text-text-100 leading-relaxed">
                        Universitas Negeri Surabaya (UNESA) is a public university located in Surabaya, East Java.
                      </p>
                      <div className="flex items-center gap-2 pt-2">
                        {/* <span className="text-[10px] text-text-200 uppercase tracking-wider font-medium">
                          Verified
                        </span> */}
                        <span className="text-[10px] text-text-200">•</span>
                        <span className="text-[10px] text-text-200">
                          Started: 2024
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </HoverCardContent>
            </HoverCard>
            , majoring in Informatics Engineering.
          </p>
          <p>
            I focus on Software Development. I am a person who is passionate about technology and always curious to learn new things. I am also a person who is responsible and always tries to do my best in everything I do.
          </p>
          <p>
            Curious about my full professional <JourneyWord />? Take a look at my <a href="/curriculum-vitae_fadly-fais-fajarruddin.pdf" target="_blank" rel="noopener noreferrer" className="underline decoration-dashed hover:decoration-solid underline-offset-4 decoration-1 text-black dark:text-white transition-colors">career</a>.
          </p>

        </div>

        <div className="flex flex-col gap-6 mt-4">
          <div className="h-px w-full bg-gray-200 dark:bg-gray-800" />
          <SkillsTabs />
          <OpenCodeUsage />
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-bold text-black dark:text-white">Journey</h2>
          <ExperienceTabs />
        </div>

        <div className="mt-6 font-mono text-sm flex flex-col gap-2">
          <div className="flex items-center gap-2 text-gray-500">
            <span>&gt;</span>
            <span>ls</span>
          </div>
          <div className="grid grid-cols-2 md:flex md:items-center gap-4 md:gap-8 pl-4">
            <Link href="/gallery" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors underline decoration-dashed underline-offset-4 decoration-1 hover:decoration-solid">
              /gallery
            </Link>
            <Link href="/contact" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors underline decoration-dashed underline-offset-4 decoration-1 hover:decoration-solid">
              /contact
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
