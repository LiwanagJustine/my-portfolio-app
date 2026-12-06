"use client";

import { useRef } from "react";
import Image from "next/image";

/** Polaroid-style photo that tilts toward the cursor, with floating "sticker" chips around it. */
export default function TiltPhoto({ src, alt, chips }: { src: string; alt: string; chips: string[] }) {
    const ref = useRef<HTMLDivElement>(null);

    const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
        const el = ref.current;
        if (!el || e.pointerType !== "mouse") return;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(-py * 10).toFixed(2)}deg) rotateY(${(px * 12).toFixed(2)}deg) rotate(-3deg)`;
    };
    const onLeave = () => {
        if (ref.current) ref.current.style.transform = "perspective(900px) rotateX(0) rotateY(0) rotate(-3deg)";
    };

    const pos = [
        "-left-4 top-10 sm:-left-10",
        "-right-3 top-1/3 sm:-right-10",
        "-left-2 bottom-24 sm:-left-8",
    ];

    return (
        <div className="relative mx-auto w-full max-w-[380px]">
            <div
                ref={ref}
                onPointerMove={onMove}
                onPointerLeave={onLeave}
                className="relative rounded-md bg-zinc-100 p-3 pb-16 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9),0_0_90px_-30px_rgba(251,146,60,0.45)] transition-transform duration-300 ease-out"
                style={{ transform: "perspective(900px) rotate(-3deg)" }}
            >
                {/* tape */}
                <span className="absolute -top-3 left-1/2 h-7 w-24 -translate-x-1/2 rotate-2 bg-white/50 shadow backdrop-blur-sm" aria-hidden="true" />
                <div className="relative aspect-[4/5] overflow-hidden">
                    <Image src={src} alt={alt} fill sizes="380px" className="object-cover" />
                </div>
                <p className="absolute inset-x-0 bottom-4 text-center font-serif text-2xl italic text-zinc-800">off the keyboard</p>
            </div>

            {chips.slice(0, 3).map((c, i) => (
                <span
                    key={c}
                    style={{ animationDelay: `${i * 1.3}s` }}
                    className={`absolute ${pos[i]} animate-float rounded-full border border-white/15 bg-black/80 px-4 py-2 font-mono text-xs text-zinc-200 shadow-xl backdrop-blur`}
                >
                    {c}
                </span>
            ))}
        </div>
    );
}
