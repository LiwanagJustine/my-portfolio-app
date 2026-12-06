"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Download } from "lucide-react";
import { site } from "@/data/site";
import IdCard from "./IdCard";

function RotatingText({ words }: { words: string[] }) {
    const [i, setI] = useState(0);
    useEffect(() => {
        const t = setInterval(() => setI((v) => (v + 1) % words.length), 2200);
        return () => clearInterval(t);
    }, [words.length]);
    return (
        <span className="relative inline-flex h-[1.625em] overflow-hidden align-bottom leading-[1.625]">
            <motion.span
                key={words[i]}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
                className="text-gradient inline-block"
            >
                {words[i]}
            </motion.span>
        </span>
    );
}

const container = { hidden: {}, show: { transition: { staggerChildren: 0.11, delayChildren: 0.15 } } };
const item = {
    hidden: { opacity: 0, y: 26 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.2, 0.7, 0.2, 1] as const } },
};

export default function Hero() {
    const ref = useRef<HTMLElement>(null);

    // Cursor-following spotlight (CSS vars only, no re-render)
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const onMove = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            el.style.setProperty("--hx", `${e.clientX - r.left}px`);
            el.style.setProperty("--hy", `${e.clientY - r.top}px`);
        };
        el.addEventListener("pointermove", onMove);
        return () => el.removeEventListener("pointermove", onMove);
    }, []);

    return (
        <section ref={ref} id="home" className="relative isolate overflow-hidden">
            <div
                className="pointer-events-none absolute inset-0 -z-10"
                style={{
                    background:
                        "radial-gradient(500px circle at var(--hx, 70%) var(--hy, 30%), rgba(139,92,246,0.14), transparent 60%)",
                }}
            />
            <div className="pointer-events-none absolute -right-40 top-10 -z-10 h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-[140px]" />
            <div className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[140px]" />

            <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-4 px-6 pb-16 pt-28 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
                <motion.div variants={container} initial="hidden" animate="show" className="text-center lg:text-left">
                    <motion.div
                        variants={item}
                        className="mx-auto mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm text-zinc-300 lg:mx-0"
                    >
                        <span className="h-2 w-2 animate-pulse-ring rounded-full bg-emerald-400" />
                        Available for new opportunities
                    </motion.div>

                    <motion.p variants={item} className="eyebrow mb-5">Hi, I&apos;m Justine Liwanag</motion.p>

                    <motion.h1
                        variants={item}
                        className="text-5xl font-semibold leading-[1.0] tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.4rem]"
                    >
                        Crafting web{" "}
                        <span className="text-gradient font-serif text-[1.12em] font-normal italic">experiences</span>{" "}
                        that feel effortless.
                    </motion.h1>

                    <motion.p
                        variants={item}
                        className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-zinc-400 lg:mx-0 lg:text-xl"
                    >
                        Frontend developer building fast, accessible interfaces with{" "}
                        <RotatingText words={site.roles} />.
                    </motion.p>

                    <motion.div variants={item} className="mt-10 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                        <a
                            href="#projects"
                            className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-black transition hover:bg-zinc-200"
                        >
                            View my work
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </a>
                        <a
                            href={site.cv}
                            download
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-3.5 font-semibold text-white transition hover:border-white/30 hover:bg-white/5"
                        >
                            <Download className="h-4 w-4" />
                            Download CV
                        </a>
                    </motion.div>

                    <motion.dl variants={item} className="mx-auto mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-white/10 pt-6 text-left lg:mx-0">
                        {[
                            ["Currently", "Dev Lead · Accenture PH"],
                            ["Stack", "Angular · .NET · AWS"],
                            ["Based in", "Bulacan, PH"],
                        ].map(([a, b]) => (
                            <div key={a}>
                                <dt className="eyebrow !text-[10px]">{a}</dt>
                                <dd className="mt-1 text-sm text-zinc-200">{b}</dd>
                            </div>
                        ))}
                    </motion.dl>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="flex justify-center lg:justify-end lg:pr-8"
                >
                    <IdCard />
                </motion.div>
            </div>
        </section>
    );
}
