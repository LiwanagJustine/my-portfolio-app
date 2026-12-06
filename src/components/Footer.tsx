import { ArrowUp } from "lucide-react";
import { navLinks, site } from "@/data/site";
import { FacebookIcon, GithubIcon, LinkedinIcon } from "./ui/Icons";

export default function Footer() {
    const year = new Date().getFullYear();
    const socials = [
        { label: "GitHub", href: site.socials.github, Icon: GithubIcon },
        { label: "LinkedIn", href: site.socials.linkedin, Icon: LinkedinIcon },
        { label: "Facebook", href: site.socials.facebook, Icon: FacebookIcon },
    ];

    return (
        <footer className="relative overflow-hidden border-t border-white/[0.06]">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 sm:flex-row lg:px-8">
                <div className="text-center sm:text-left">
                    <p className="font-semibold">{site.name}</p>
                    <p className="text-sm text-zinc-500">© {year} · Built with Next.js &amp; Tailwind</p>
                </div>

                <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-zinc-400">
                    {navLinks.map((l) => (
                        <a key={l.id} href={`#${l.id}`} className="transition hover:text-white">{l.label}</a>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    {socials.map(({ label, href, Icon }) => (
                        <a
                            key={label}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={label}
                            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-zinc-400 transition hover:border-white/30 hover:text-white"
                        >
                            <Icon className="h-4 w-4" />
                        </a>
                    ))}
                    <a
                        href="#home"
                        aria-label="Back to top"
                        className="grid h-10 w-10 place-items-center rounded-full bg-white text-black transition hover:bg-zinc-200"
                    >
                        <ArrowUp className="h-4 w-4" />
                    </a>
                </div>
            </div>
            <div aria-hidden="true" className="stroke-text pointer-events-none -mb-[3.2vw] select-none text-center font-serif text-[22vw] italic leading-[0.85]">
                Liwanag
            </div>
        </footer>
    );
}
