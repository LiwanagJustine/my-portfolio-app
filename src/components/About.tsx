import { ArrowUpRight, Download } from "lucide-react";
import { site } from "@/data/site";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import TiltPhoto from "./ui/TiltPhoto";

const process = [
    ["Plan", "Break features into user stories and component mockups."],
    ["Build", "Reusable components in short sprints with Angular and React."],
    ["Refine", "Iterate on code quality, UX details and polish every sprint."],
    ["Ship", "Code review, testing, and delivery through CI/CD."],
];

export default function About() {
    return (
        <section id="about" className="relative py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <SectionHeading index="01" label="About" title="More than" accent="just code." />

                <div className="grid items-center gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
                    <Reveal>
                        <TiltPhoto
                            src={site.photoCasual}
                            alt="Justine Liwanag smiling in front of a sunset by the sea"
                            chips={["Angular", "C#.NET", "AWS"]}
                        />
                    </Reveal>

                    <div>
                        <Reveal delay={0.05}>
                            <p className="text-2xl font-medium leading-snug tracking-tight text-zinc-200 sm:text-3xl">
                                I&apos;m Justine, a frontend developer from Bulacan, Philippines. By day I build enterprise{" "}
                                <span className="text-gradient font-serif text-[1.1em] italic">Angular</span> apps backed by C#.NET and AWS.
                                I care about interfaces that feel effortless and code that&apos;s easy for the next person to pick up, which is
                                why I love mentoring teammates, too.
                            </p>
                        </Reveal>

                        <Reveal delay={0.1} className="mt-12">
                            <p className="eyebrow mb-4">How I work</p>
                            <ol className="divide-y divide-white/10 border-y border-white/10">
                                {process.map(([title, desc], i) => (
                                    <li key={title} className="group grid grid-cols-[3rem_6rem_1fr] items-baseline gap-3 py-4 transition-colors hover:bg-white/[0.02]">
                                        <span className="font-mono text-sm text-violet-400">0{i + 1}</span>
                                        <span className="font-serif text-2xl italic text-white">{title}</span>
                                        <span className="text-sm leading-relaxed text-zinc-400">{desc}</span>
                                    </li>
                                ))}
                            </ol>
                        </Reveal>

                        <Reveal delay={0.15} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                            <a
                                href={site.cv}
                                download
                                className="group inline-flex items-center gap-2 border-b border-white/30 pb-1 text-lg transition hover:border-white"
                            >
                                <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                                Download my CV
                            </a>
                            <a
                                href="#contact"
                                className="group inline-flex items-center gap-1 text-lg text-zinc-400 transition hover:text-white"
                            >
                                Let&apos;s talk
                                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </a>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
}
