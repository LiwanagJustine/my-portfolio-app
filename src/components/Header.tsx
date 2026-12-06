"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import { navLinks, site } from "@/data/site";
import { useActiveSection } from "@/hooks/useActiveSection";

export default function Header() {
    const [open, setOpen] = useState(false);
    const ids = useMemo(() => navLinks.map((l) => l.id), []);
    const active = useActiveSection(ids);
    const { scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

    return (
        <>
            {/* Scroll progress (no React re-renders) */}
            <motion.div
                style={{ scaleX: progress }}
                className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-violet-500 to-cyan-400"
            />

            <motion.header
                initial={{ y: -40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
                className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
            >
                <div className="w-full max-w-4xl">
                    <div className="flex items-center justify-between rounded-full border border-white/10 bg-black/60 py-2 pl-5 pr-2 backdrop-blur-xl">
                        <a href="#home" className="flex items-center gap-2 text-sm font-semibold tracking-tight">
                            <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-[11px] font-bold text-black">JL</span>
                            <span className="hidden sm:inline">{site.name}</span>
                        </a>

                        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
                            {navLinks.map((l) => (
                                <a
                                    key={l.id}
                                    href={`#${l.id}`}
                                    className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors ${active === l.id ? "text-white" : "text-zinc-400 hover:text-white"}`}
                                >
                                    {active === l.id && (
                                        <motion.span
                                            layoutId="nav-pill"
                                            className="absolute inset-0 rounded-full bg-white/10"
                                            transition={{ type: "spring", stiffness: 400, damping: 32 }}
                                        />
                                    )}
                                    <span className="relative">{l.label}</span>
                                </a>
                            ))}
                        </nav>

                        <div className="flex items-center gap-2">
                            <a
                                href="#contact"
                                className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-black transition hover:bg-zinc-200"
                            >
                                Hire me
                            </a>
                            <button
                                type="button"
                                aria-label={open ? "Close menu" : "Open menu"}
                                aria-expanded={open}
                                onClick={() => setOpen((v) => !v)}
                                className="grid h-9 w-9 place-items-center rounded-full text-zinc-300 hover:bg-white/10 md:hidden"
                            >
                                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                            </button>
                        </div>
                    </div>

                    <AnimatePresence>
                        {open && (
                            <motion.nav
                                aria-label="Mobile"
                                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                                transition={{ duration: 0.2 }}
                                className="mt-2 flex flex-col rounded-3xl border border-white/10 bg-black/80 p-2 backdrop-blur-xl md:hidden"
                            >
                                {navLinks.map((l) => (
                                    <a
                                        key={l.id}
                                        href={`#${l.id}`}
                                        onClick={() => setOpen(false)}
                                        className={`rounded-2xl px-4 py-3 text-sm ${active === l.id ? "bg-white/10 text-white" : "text-zinc-400"}`}
                                    >
                                        {l.label}
                                    </a>
                                ))}
                            </motion.nav>
                        )}
                    </AnimatePresence>
                </div>
            </motion.header>
        </>
    );
}
