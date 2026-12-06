"use client";

import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { AlertCircle, ArrowUpRight, Check, Copy, Loader2, Mail, Phone, Send } from "lucide-react";
import { site } from "@/data/site";
import { FacebookIcon, GithubIcon, LinkedinIcon } from "./ui/Icons";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

// Prefer env vars (set NEXT_PUBLIC_EMAILJS_* in .env.local / Vercel); fall back to the existing values.
const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "service_tzg9ieg";
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "template_t8l0gvo";
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "wq1jftqFOPkZbhtXr";

const field =
    "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white placeholder-zinc-600 outline-none transition focus:border-violet-400/60 focus:bg-white/[0.05] focus:ring-4 focus:ring-violet-500/10";

const links = [
    { label: "GitHub", href: site.socials.github, Icon: GithubIcon },
    { label: "LinkedIn", href: site.socials.linkedin, Icon: LinkedinIcon },
    { label: "Facebook", href: site.socials.facebook, Icon: FacebookIcon },
];

export default function Contact() {
    const formRef = useRef<HTMLFormElement>(null);
    const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
    const [error, setError] = useState("");
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (status === "success" || status === "error") {
            const t = setTimeout(() => setStatus("idle"), 8000);
            return () => clearTimeout(t);
        }
    }, [status]);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(site.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${site.email}`;
        }
    };

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = formRef.current;
        if (!form) return;

        // Honeypot: real users never fill this hidden field
        if ((form.elements.namedItem("company") as HTMLInputElement)?.value) return;

        setStatus("sending");
        setError("");
        try {
            (form.elements.namedItem("time") as HTMLInputElement).value = new Date().toLocaleString();
            await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form, { publicKey: PUBLIC_KEY });
            setStatus("success");
            form.reset();
        } catch (err) {
            console.error("Failed to send email:", err);
            setError("Something went wrong. Please try again or email me directly.");
            setStatus("error");
        }
    };

    return (
        <section id="contact" className="relative py-24 sm:py-32">
            <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[500px] bg-[radial-gradient(ellipse_at_bottom,rgba(139,92,246,0.18),transparent_65%)]" />
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <SectionHeading index="05" label="Contact" title="Let's work" accent="together." description="Have a project in mind or want to collaborate? I'd love to hear from you." />

                <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
                    <Reveal className="space-y-4">
                        <button
                            onClick={copyEmail}
                            className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-left transition hover:border-violet-400/50 hover:bg-white/[0.06]"
                        >
                            <span className="flex items-center gap-4">
                                <Mail className="h-5 w-5 text-violet-400" />
                                <span>
                                    <span className="eyebrow block !text-[10px]">Email</span>
                                    <span className="break-all text-lg">{site.email}</span>
                                </span>
                            </span>
                            <span className="flex items-center gap-1.5 font-mono text-xs text-zinc-500 group-hover:text-white" aria-live="polite">
                                {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                                {copied ? "Copied" : "Copy"}
                            </span>
                        </button>

                        <a
                            href={site.phoneHref}
                            className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-violet-400/50 hover:bg-white/[0.06]"
                        >
                            <Phone className="h-5 w-5 text-violet-400" />
                            <span>
                                <span className="eyebrow block !text-[10px]">Phone</span>
                                <span className="text-lg">{site.phone}</span>
                            </span>
                        </a>

                        <div className="grid grid-cols-3 gap-3 pt-2">
                            {links.map(({ label, href, Icon }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex flex-col items-start gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-white/25 hover:bg-white/[0.06]"
                                >
                                    <span className="flex w-full items-center justify-between">
                                        <Icon className="h-5 w-5" />
                                        <ArrowUpRight className="h-4 w-4 text-zinc-600 transition group-hover:text-white" />
                                    </span>
                                    <span className="text-sm">{label}</span>
                                </a>
                            ))}
                        </div>
                    </Reveal>

                    <Reveal delay={0.1}>
                        <form ref={formRef} onSubmit={onSubmit} className="space-y-4 rounded-3xl border border-white/10 bg-surface p-6 sm:p-8">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label htmlFor="name" className="mb-2 block text-sm text-zinc-400">Full name</label>
                                    <input id="name" name="name" required autoComplete="name" placeholder="Your name" className={field} />
                                </div>
                                <div>
                                    <label htmlFor="email" className="mb-2 block text-sm text-zinc-400">Email</label>
                                    <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@email.com" className={field} />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="subject" className="mb-2 block text-sm text-zinc-400">Subject</label>
                                <input id="subject" name="title" required placeholder="Project inquiry, collaboration…" className={field} />
                            </div>
                            <div>
                                <label htmlFor="message" className="mb-2 block text-sm text-zinc-400">Message</label>
                                <textarea id="message" name="message" required rows={6} placeholder="Tell me about your project…" className={`${field} resize-none`} />
                            </div>

                            <input type="hidden" name="time" defaultValue="" />
                            {/* Honeypot */}
                            <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

                            <button
                                type="submit"
                                disabled={status === "sending"}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3.5 font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {status === "sending" ? (
                                    <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</>
                                ) : (
                                    <><Send className="h-4 w-4" /> Send message</>
                                )}
                            </button>

                            <div aria-live="polite" className="min-h-6 text-sm">
                                {status === "success" && (
                                    <p className="flex items-center gap-2 text-emerald-400"><Check className="h-4 w-4" /> Message sent. I&apos;ll get back to you soon!</p>
                                )}
                                {status === "error" && (
                                    <p className="flex items-center gap-2 text-red-400"><AlertCircle className="h-4 w-4" /> {error}</p>
                                )}
                            </div>
                        </form>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
