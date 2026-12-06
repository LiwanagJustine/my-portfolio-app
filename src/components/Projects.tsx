"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight, Lock } from "lucide-react";
import { projects, type Project } from "@/data/site";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const allCategories = [
    { id: "all", name: "All" },
    { id: "angular", name: "Angular" },
    { id: "nextjs", name: "Next.js" },
    { id: "react", name: "React" },
    { id: "webapp", name: "Web Apps" },
] as const;

// Only show filter chips for categories that actually have projects
const categories = allCategories.filter((c) => c.id === "all" || projects.some((p) => p.category === c.id));

function Shot({ p, className = "" }: { p: Project; className?: string }) {
    return (
        <div className={`relative overflow-hidden bg-zinc-950 ${className}`}>
            {p.image ? (
                <Image src={p.image} alt={`${p.title} screenshot`} fill sizes="(min-width: 768px) 360px, 100vw" className="object-cover" />
            ) : (
                <div className="grid h-full w-full place-items-center text-zinc-600">
                    <div className="text-center">
                        <Lock className="mx-auto mb-2 h-6 w-6" />
                        <p className="font-mono text-[11px] tracking-widest">CONFIDENTIAL</p>
                    </div>
                </div>
            )}
        </div>
    );
}

export default function Projects() {
    const [filter, setFilter] = useState<(typeof allCategories)[number]["id"]>("all");
    const [active, setActive] = useState<Project | null>(null);
    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const x = useSpring(mx, { stiffness: 260, damping: 28, mass: 0.4 });
    const y = useSpring(my, { stiffness: 260, damping: 28, mass: 0.4 });

    const list = filter === "all" ? projects : projects.filter((p) => p.category === filter);

    const onMove = (e: React.MouseEvent) => {
        mx.set(Math.min(e.clientX + 28, window.innerWidth - 400));
        my.set(e.clientY - 120);
    };

    return (
        <section id="projects" className="relative py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <SectionHeading
                    index="03"
                    label="Projects"
                    title="Selected"
                    accent="work."
                    description="A mix of enterprise tools, dashboards and personal builds. Some details are limited due to client confidentiality."
                />

                <Reveal className="mb-10 flex flex-wrap gap-2" delay={0.05}>
                    {categories.map((c) => (
                        <button
                            key={c.id}
                            onClick={() => setFilter(c.id)}
                            aria-pressed={filter === c.id}
                            className={`rounded-full border px-5 py-2 text-sm transition ${filter === c.id ? "border-white bg-white text-black" : "border-white/10 text-zinc-400 hover:border-white/30 hover:text-white"}`}
                        >
                            {c.name}
                        </button>
                    ))}
                </Reveal>

                <ul onMouseMove={onMove} onMouseLeave={() => setActive(null)} className="border-b border-white/10">
                    {list.map((p, i) => {
                        const Wrapper = p.liveUrl ? "a" : "div";
                        return (
                            <motion.li
                                key={p.id}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{ duration: 0.5, delay: i * 0.04 }}
                                onMouseEnter={() => setActive(p)}
                                className="group border-t border-white/10"
                            >
                                <Wrapper
                                    {...(p.liveUrl ? { href: p.liveUrl, target: "_blank", rel: "noopener noreferrer", "aria-label": `${p.title} (opens live site)` } : {})}
                                    className="block py-7 transition-colors duration-300 hover:bg-white/[0.025] sm:py-9"
                                >
                                    {/* mobile thumbnail (no hover on touch) */}
                                    <Shot p={p} className="mb-5 aspect-[16/10] rounded-xl md:hidden" />

                                    <div className="grid items-start gap-4 md:grid-cols-[4rem_1.3fr_1fr_2.5rem] md:gap-8">
                                        <span className="hidden font-mono text-sm text-zinc-600 md:block">0{i + 1}</span>

                                        <div>
                                            <h3 className="text-3xl font-semibold tracking-tight transition-all duration-300 group-hover:translate-x-2 sm:text-4xl lg:text-5xl">
                                                <span className="group-hover:text-gradient group-hover:font-serif group-hover:font-normal group-hover:italic">
                                                    {p.title}
                                                </span>
                                            </h3>
                                            <ul className={`mt-4 flex flex-wrap gap-1.5 ${p.technologies.length ? "" : "hidden"}`}>
                                                {p.technologies.slice(0, 10).map((t) => (
                                                    <li key={t} className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[11px] text-zinc-500">
                                                        {t}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <p className="line-clamp-4 text-sm leading-relaxed text-zinc-400">{p.description}</p>

                                        <span className="hidden justify-self-end md:block">
                                            {p.liveUrl ? (
                                                <ArrowUpRight className="h-7 w-7 text-zinc-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
                                            ) : (
                                                <Lock className="h-4 w-4 text-zinc-700" aria-label="Private project" />
                                            )}
                                        </span>
                                    </div>
                                </Wrapper>
                            </motion.li>
                        );
                    })}
                </ul>
            </div>

            {/* Cursor-following preview (desktop only) */}
            <motion.div style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-40 hidden w-[360px] md:block">
                <AnimatePresence mode="wait">
                    {active && (
                        <motion.div
                            key={active.id}
                            initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
                            animate={{ opacity: 1, scale: 1, rotate: -2 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden rounded-xl border border-white/15 shadow-[0_30px_70px_-10px_rgba(0,0,0,0.9)]"
                        >
                            <Shot p={active} className="aspect-[16/10]" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </section>
    );
}
