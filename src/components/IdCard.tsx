"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Download, Mail, MousePointer2, RotateCw } from "lucide-react";
import { site } from "@/data/site";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

/**
 * Hanging employee-ID card.
 *
 * - The lanyard + card are one rigid group that rotates around a pivot (a pendulum).
 * - Drag the card: it follows the cursor around the pivot. Release: it swings back and settles.
 * - Click (or fling it hard): it flips to the back side with a springy overshoot.
 * - While dragging sideways the card also twists in 3D.
 *
 * All motion runs in one requestAnimationFrame loop that writes straight to the DOM
 * (no React re-renders while animating) and sleeps when the card is at rest.
 */

const CARD_W = 300;
const CARD_H = 440;
const STRAP_H = 170;

// Physics tuning
const GRAVITY = 6.2; // pendulum stiffness (rad/s^2) -> ~2.5 s period
const DAMPING = 0.55; // air drag
const FLIP_K = 90; // flip spring stiffness
const FLIP_C = 11; // flip spring damping (underdamped = nice overshoot)
const FLING_FLIP = 4.5; // rad/s release speed that triggers a flip
const MAX_ANGLE = 1.25; // rad (~72deg)

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export default function IdCard() {
    const containerRef = useRef<HTMLDivElement>(null);
    const groupRef = useRef<HTMLDivElement>(null);
    const cardRef = useRef<HTMLDivElement>(null);
    const hintRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        const group = groupRef.current;
        const card = cardRef.current;
        if (!container || !group || !card) return;

        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        const s = {
            theta: reduce ? 0 : 0.55, // start swung to the side so it swings in on load
            omega: 0,
            flip: 0,
            flipV: 0,
            flipT: 0,
            twist: 0,
            drag: false,
            grabOffset: 0,
            startX: 0,
            startY: 0,
            startT: 0,
            moved: 0,
            running: false,
            raf: 0,
            last: 0,
        };

        const render = () => {
            group.style.transform = `rotate(${-s.theta}rad)`;
            const extra = clamp(-s.omega * 2.2, -9, 9); // card lags slightly behind the strap
            const ry = s.flip + s.twist;
            card.style.transform = `rotateZ(${extra}deg) rotateY(${ry}deg)`;
            card.style.setProperty("--shine", `${50 + s.theta * 55 + ry / 3.2}%`);
        };

        const wake = () => {
            if (s.running) return;
            s.running = true;
            s.last = performance.now();
            s.raf = requestAnimationFrame(step);
        };

        function step(now: number) {
            const dt = Math.min(0.032, (now - s.last) / 1000);
            s.last = now;

            if (!s.drag) {
                const n = 3;
                const h = dt / n;
                for (let i = 0; i < n; i++) {
                    s.omega += (-GRAVITY * Math.sin(s.theta) - DAMPING * s.omega) * h;
                    s.theta += s.omega * h;
                }
                s.twist *= Math.exp(-dt * 7);
            }

            s.flipV += ((s.flipT - s.flip) * FLIP_K - s.flipV * FLIP_C) * dt;
            s.flip += s.flipV * dt;

            render();

            const atRest =
                !s.drag &&
                Math.abs(s.theta) < 0.0008 &&
                Math.abs(s.omega) < 0.004 &&
                Math.abs(s.twist) < 0.05 &&
                Math.abs(s.flipT - s.flip) < 0.05 &&
                Math.abs(s.flipV) < 0.2;

            if (atRest) {
                s.theta = 0;
                s.omega = 0;
                s.flip = s.flipT;
                render();
                s.running = false;
                return;
            }
            s.raf = requestAnimationFrame(step);
        }

        const pivotAngle = (clientX: number, clientY: number) => {
            const r = container.getBoundingClientRect();
            const dx = clientX - (r.left + r.width / 2);
            const dy = Math.max(30, clientY - r.top);
            return Math.atan2(dx, dy);
        };

        const onMove = (e: PointerEvent) => {
            if (!s.drag) return;
            const now = performance.now();
            const dt = Math.max(0.001, (now - s.last) / 1000);
            const target = clamp(pivotAngle(e.clientX, e.clientY) - s.grabOffset, -MAX_ANGLE, MAX_ANGLE);
            const prev = s.theta;
            s.theta += (target - s.theta) * 0.45;
            const inst = (s.theta - prev) / dt;
            s.omega = s.omega * 0.6 + inst * 0.4;
            s.twist = clamp((e.clientX - s.startX) * 0.35, -70, 70);
            s.moved = Math.max(s.moved, Math.hypot(e.clientX - s.startX, e.clientY - s.startY));
            s.last = now;
            render();
        };

        const onUp = () => {
            if (!s.drag) return;
            s.drag = false;
            window.removeEventListener("pointermove", onMove);
            window.removeEventListener("pointerup", onUp);
            window.removeEventListener("pointercancel", onUp);
            card.style.cursor = "";
            document.body.style.userSelect = "";

            const isClick = s.moved < 6 && performance.now() - s.startT < 400;
            const isFling = Math.abs(s.omega) > FLING_FLIP;
            if (isClick || isFling) {
                const dir = isClick ? 1 : s.omega >= 0 ? 1 : -1;
                s.flipT += 180 * dir;
            }
            if (isClick) s.omega = 0.9; // little nudge so a click also makes it sway
            hintRef.current?.classList.add("opacity-0");
            wake();
        };

        const onDown = (e: PointerEvent) => {
            if (e.button !== 0) return;
            if ((e.target as HTMLElement).closest("a,button")) return; // keep back-side links clickable
            s.drag = true;
            s.moved = 0;
            s.startX = e.clientX;
            s.startY = e.clientY;
            s.startT = performance.now();
            s.grabOffset = pivotAngle(e.clientX, e.clientY) - s.theta;
            s.last = performance.now();
            card.style.cursor = "grabbing";
            document.body.style.userSelect = "none";
            window.addEventListener("pointermove", onMove);
            window.addEventListener("pointerup", onUp);
            window.addEventListener("pointercancel", onUp);
            wake();
        };

        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Enter" || e.key === " ") {
                if ((e.target as HTMLElement).closest("a,button")) return;
                e.preventDefault();
                s.flipT += 180;
                s.omega = 1.2;
                wake();
            }
        };

        const hit = card.parentElement as HTMLElement;
        hit.addEventListener("pointerdown", onDown);
        hit.addEventListener("keydown", onKey);

        render();
        wake();

        return () => {
            cancelAnimationFrame(s.raf);
            hit.removeEventListener("pointerdown", onDown);
            hit.removeEventListener("keydown", onKey);
            window.removeEventListener("pointermove", onMove);
            window.removeEventListener("pointerup", onUp);
            window.removeEventListener("pointercancel", onUp);
            document.body.style.userSelect = "";
        };
    }, []);

    return (
        <div className="relative mx-auto flex w-full flex-col items-center">
            {/* Layout box matches the scaled size; the pivot is top-center so angles stay correct */}
            <div className="relative h-[calc(620px*0.78)] w-[calc(300px*0.78)] sm:h-[620px] sm:w-[300px]">
            <div
                ref={containerRef}
                className="absolute left-1/2 top-0 origin-top -translate-x-1/2 scale-[0.78] sm:scale-100"
                style={{ width: CARD_W, height: STRAP_H + CARD_H + 10 }}
            >
                {/* Anchor on the "ceiling" */}
                <div className="absolute left-1/2 -top-2 z-30 h-4 w-14 -translate-x-1/2 rounded-b-lg border border-white/15 bg-gradient-to-b from-zinc-700 to-zinc-900 shadow-lg" />

                {/* Pendulum group: strap + clip + card, rotates about the anchor */}
                <div
                    ref={groupRef}
                    className="absolute left-0 top-0 will-change-transform"
                    style={{ width: CARD_W, height: STRAP_H + CARD_H, transformOrigin: "50% 0" }}
                >
                    {/* Lanyard strap */}
                    <div
                        className="absolute left-1/2 top-0 z-10 -translate-x-1/2 overflow-hidden border-x border-white/10 bg-gradient-to-b from-zinc-900 via-zinc-800 to-zinc-900"
                        style={{ width: 38, height: STRAP_H }}
                    >
                        <div className="absolute inset-0 bg-[repeating-linear-gradient(180deg,transparent_0_46px,rgba(139,92,246,0.55)_46px_48px)]" />
                        <span className="absolute left-1/2 top-3 -translate-x-1/2 whitespace-nowrap font-mono text-[9px] tracking-[0.3em] text-zinc-300 [writing-mode:vertical-rl]">
                            JUSTINE LIWANAG • DEVELOPER •
                        </span>
                    </div>

                    {/* Metal clip */}
                    <div
                        className="absolute left-1/2 z-20 -translate-x-1/2"
                        style={{ top: STRAP_H - 38, width: 34 }}
                    >
                        <div className="mx-auto h-7 w-7 rounded-full border-[3px] border-zinc-400 bg-transparent shadow" />
                        <div className="mx-auto -mt-1 h-6 w-[30px] rounded-md border border-zinc-500 bg-gradient-to-b from-zinc-300 to-zinc-500 shadow-md" />
                    </div>

                    {/* Card */}
                    <div
                        role="group"
                        tabIndex={0}
                        aria-label="Interactive ID card. Drag to swing it, click or press Enter to flip."
                        className="absolute left-0 cursor-grab select-none outline-none [touch-action:pan-y] focus-visible:ring-2 focus-visible:ring-cyan-400/70 focus-visible:rounded-3xl"
                        style={{ top: STRAP_H, width: CARD_W, height: CARD_H, perspective: 1100 }}
                    >
                        <div
                            ref={cardRef}
                            className="relative h-full w-full"
                            style={{ transformStyle: "preserve-3d", transformOrigin: "50% 0" }}
                        >
                            {/* ---------- FRONT ---------- */}
                            <div className="id-card-face">
                                <div className="mx-auto mt-3 h-2 w-16 rounded-full bg-black shadow-[inset_0_1px_3px_rgba(0,0,0,1),0_1px_0_rgba(255,255,255,0.12)]" />
                                <div className="mt-3 flex items-center justify-between px-5">
                                    <span className="font-mono text-[10px] tracking-[0.25em] text-zinc-400">DEVELOPER ACCESS</span>
                                    <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-emerald-400">
                                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                                        ACTIVE
                                    </span>
                                </div>
                                <div className="relative mx-auto mt-3 h-[228px] w-[200px] overflow-hidden rounded-2xl border border-white/15 shadow-[0_0_30px_-8px_rgba(139,92,246,0.6)]">
                                    <Image
                                        src={site.photo}
                                        alt="Portrait of Justine Liwanag"
                                        fill
                                        priority
                                        sizes="200px"
                                        draggable={false}
                                        className="pointer-events-none object-cover object-[50%_18%]"
                                    />
                                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 to-transparent" />
                                </div>

                                <div className="px-6 pt-3 text-center">
                                    <h3 className="text-[22px] font-semibold leading-tight tracking-tight text-white">{site.name}</h3>
                                    <p className="text-gradient mt-0.5 text-sm font-medium">{site.role}</p>
                                </div>

                                <div className="absolute inset-x-5 bottom-4 flex items-end justify-between">
                                    <div className="font-mono text-[10px] leading-4 text-zinc-500">
                                        <div>ID NO.</div>
                                        <div className="text-xs tracking-widest text-zinc-300">{site.idNumber}</div>
                                    </div>
                                    <div className="barcode h-7 w-24 opacity-90" aria-hidden="true" />
                                </div>
                                <div className="id-card-shine" />
                            </div>

                            {/* ---------- BACK ---------- */}
                            <div className="id-card-face" style={{ transform: "rotateY(180deg)" }}>
                                <div className="flex h-full flex-col px-6 pb-5 pt-5">
                                    <div className="mx-auto h-2 w-16 rounded-full bg-black shadow-[inset_0_1px_3px_rgba(0,0,0,1),0_1px_0_rgba(255,255,255,0.12)]" />
                                    <p className="eyebrow mt-5 text-center !text-[10px]">If found, please hire me</p>
                                    <h3 className="mt-2 text-center text-xl font-semibold tracking-tight">Let&apos;s build something.</h3>

                                    <div className="mt-5 space-y-2.5 text-[13px]">
                                        <a
                                            href={`mailto:${site.email}`}
                                            className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-zinc-200 transition hover:border-violet-400/50 hover:bg-white/[0.07]"
                                        >
                                            <Mail className="h-4 w-4 shrink-0 text-violet-400" />
                                            <span className="truncate">{site.email}</span>
                                        </a>
                                        <a
                                            href={site.socials.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-zinc-200 transition hover:border-violet-400/50 hover:bg-white/[0.07]"
                                        >
                                            <GithubIcon className="h-4 w-4 shrink-0 text-violet-400" />
                                            <span className="truncate">github.com/LiwanagJustine</span>
                                        </a>
                                        <a
                                            href={site.socials.linkedin}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-zinc-200 transition hover:border-violet-400/50 hover:bg-white/[0.07]"
                                        >
                                            <LinkedinIcon className="h-4 w-4 shrink-0 text-violet-400" />
                                            <span className="truncate">LinkedIn</span>
                                        </a>
                                    </div>

                                    <a
                                        href={site.cv}
                                        download
                                        className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-white py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
                                    >
                                        <Download className="h-4 w-4" />
                                        Download CV
                                    </a>

                                    <div className="mt-auto flex items-end justify-between font-mono text-[10px] text-zinc-500">
                                        <span>{site.location.toUpperCase()}</span>
                                        <div className="barcode h-6 w-20 opacity-80" aria-hidden="true" />
                                    </div>
                                </div>
                                <div className="id-card-shine" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            </div>

            <div
                ref={hintRef}
                className="mt-3 flex items-center gap-4 font-mono text-[11px] tracking-wider text-zinc-500 transition-opacity duration-700"
            >
                <span className="flex items-center gap-1.5">
                    <MousePointer2 className="h-3.5 w-3.5" /> DRAG ME
                </span>
                <span className="h-3 w-px bg-zinc-700" />
                <span className="flex items-center gap-1.5">
                    <RotateCw className="h-3.5 w-3.5" /> CLICK TO FLIP
                </span>
            </div>
        </div>
    );
}
