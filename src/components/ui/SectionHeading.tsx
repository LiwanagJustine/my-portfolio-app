import Reveal from "./Reveal";

export default function SectionHeading({
    index,
    label,
    title,
    accent,
    description,
}: {
    index: string;
    label: string;
    title: string;
    accent: string;
    description?: string;
}) {
    return (
        <Reveal className="mb-14 max-w-4xl sm:mb-20">
            <div className="flex items-end gap-5">
                <span className="stroke-text font-serif text-7xl italic leading-[0.8] sm:text-8xl" aria-hidden="true">
                    {index}
                </span>
                <p className="eyebrow pb-1">{label}</p>
            </div>
            <h2 className="mt-5 text-5xl font-semibold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
                {title}{" "}
                <span className="text-gradient font-serif text-[1.1em] font-normal italic">{accent}</span>
            </h2>
            {description && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">{description}</p>}
        </Reveal>
    );
}
