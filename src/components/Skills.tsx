import { marqueeTech, skillGroups } from "@/data/site";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

function Row({ reverse, outline }: { reverse?: boolean; outline?: boolean }) {
    const loop = [...marqueeTech, ...marqueeTech];
    return (
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
            <div className={`flex w-max gap-10 hover:[animation-play-state:paused] ${reverse ? "animate-marquee-rev" : "animate-marquee"}`}>
                {loop.map((t, i) => (
                    <span
                        key={i}
                        className={`flex items-center gap-10 whitespace-nowrap text-5xl font-semibold tracking-tight sm:text-7xl ${outline ? "stroke-text" : "text-zinc-200"}`}
                    >
                        {t}
                        <span className="font-serif text-3xl italic text-violet-400" aria-hidden="true">✦</span>
                    </span>
                ))}
            </div>
        </div>
    );
}

export default function Skills() {
    return (
        <section id="skills" className="relative py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <SectionHeading
                    index="04"
                    label="Skills"
                    title="Tools I"
                    accent="build with."
                    description="From Angular and React interfaces to .NET and AWS backends, shipped through Azure DevOps CI/CD, tested with Jasmine and Moq, and sped up with AI tooling."
                />
            </div>

            <Reveal className="mb-20 space-y-3 py-4">
                <Row outline />
                <Row reverse />
            </Reveal>

            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <dl className="border-t border-white/10">
                    {skillGroups.map((g, i) => (
                        <Reveal key={g.title} delay={i * 0.05}>
                            <div className="grid gap-4 border-b border-white/10 py-8 md:grid-cols-[16rem_1fr] md:gap-10">
                                <dt className="font-serif text-3xl italic text-white">{g.title}</dt>
                                <dd className="flex flex-wrap gap-x-1 gap-y-2 text-lg text-zinc-400">
                                    {g.items.map((item, k) => (
                                        <span key={item} className="group/item">
                                            <span className="cursor-default transition-colors duration-200 group-hover/item:text-white">{item}</span>
                                            {k < g.items.length - 1 && <span className="mx-2 text-zinc-700">/</span>}
                                        </span>
                                    ))}
                                </dd>
                            </div>
                        </Reveal>
                    ))}
                </dl>
            </div>
        </section>
    );
}
