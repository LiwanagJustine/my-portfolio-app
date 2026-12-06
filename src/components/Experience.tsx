"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { education, experience } from "@/data/site";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

function Dot({ live }: { live?: boolean }) {
    return (
        <span className="absolute -left-[37px] top-1.5 flex h-[11px] w-[11px] md:-left-[54px]">
            {live && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400/70" />}
            <span className={`relative inline-flex h-full w-full rounded-full border-2 border-black ${live ? "bg-violet-400" : "bg-zinc-500"}`} />
        </span>
    );
}

export default function Experience() {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 55%"] });
    const grow = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });

    return (
        <section id="experience" className="relative py-24 sm:py-32">
            <div className="mx-auto max-w-5xl px-6 lg:px-8">
                <SectionHeading
                    index="02"
                    label="Experience"
                    title="Where I've"
                    accent="been building."
                    description="Enterprise work at Accenture Philippines across two projects, from equity management to risk."
                />

                <div ref={ref} className="relative ml-1 pl-8 md:pl-12">
                    <div className="absolute bottom-2 left-0 top-2 w-px bg-white/10" />
                    <motion.div
                        style={{ scaleY: grow }}
                        className="absolute bottom-2 left-0 top-2 w-px origin-top bg-gradient-to-b from-violet-500 via-violet-400 to-cyan-400"
                    />

                    <div className="space-y-14">
                        {experience.map((job) => (
                            <Reveal key={job.project} className="relative">
                                <Dot live={job.current} />
                                <p className="font-mono text-xs tracking-wider text-zinc-500">{job.period}</p>
                                <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                                    {job.company} <span className="text-zinc-600">/</span>{" "}
                                    <span className="font-serif text-[1.08em] font-normal italic text-zinc-300">{job.project}</span>
                                </h3>
                                <p className="mt-1 text-sm text-violet-300">{job.role}</p>

                                <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-zinc-400">
                                    {job.points.map((p) => (
                                        <li key={p} className="flex gap-3">
                                            <span className="mt-2.5 h-px w-4 shrink-0 bg-zinc-600" />
                                            {p}
                                        </li>
                                    ))}
                                </ul>

                                <ul className="mt-5 flex flex-wrap gap-2">
                                    {job.stack.map((t) => (
                                        <li key={t} className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-zinc-400">
                                            {t}
                                        </li>
                                    ))}
                                </ul>
                            </Reveal>
                        ))}

                        <Reveal className="relative">
                            <Dot />
                            <p className="font-mono text-xs tracking-wider text-zinc-500">{education.period}</p>
                            <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                                {education.school} <span className="text-zinc-600">/</span>{" "}
                                <span className="font-serif text-[1.08em] font-normal italic text-zinc-300">Education</span>
                            </h3>
                            <p className="mt-1 text-sm text-violet-300">{education.degree}</p>
                            <p className="mt-4 text-[15px] text-zinc-400">Coursework: {education.note}</p>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
}
