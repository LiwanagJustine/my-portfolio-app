"use client";

import { useEffect, useRef } from "react";

/** A small ring that trails the cursor and grows over interactive elements. Desktop (fine pointer) only. */
export default function Cursor() {
    const ring = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ring.current;
        if (!el || !window.matchMedia("(pointer: fine)").matches) return;

        let x = 0, y = 0, cx = 0, cy = 0, raf = 0;

        const onMove = (e: PointerEvent) => {
            x = e.clientX;
            y = e.clientY;
            el.style.opacity = "1";
            const over = (e.target as HTMLElement).closest("a,button,input,textarea,[role=group]");
            el.dataset.hover = over ? "1" : "0";
        };
        const onLeave = () => {
            el.style.opacity = "0";
        };
        const loop = () => {
            cx += (x - cx) * 0.2;
            cy += (y - cy) * 0.2;
            el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
            raf = requestAnimationFrame(loop);
        };

        window.addEventListener("pointermove", onMove);
        document.documentElement.addEventListener("pointerleave", onLeave);
        raf = requestAnimationFrame(loop);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("pointermove", onMove);
            document.documentElement.removeEventListener("pointerleave", onLeave);
        };
    }, []);

    return <div ref={ring} className="cursor-ring" aria-hidden="true" />;
}
