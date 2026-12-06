import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const serif = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });

export const metadata: Metadata = {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://my-portfolio-app.vercel.app"),
    icons: { icon: "/icon.svg" },
    title: "Justine Liwanag - Frontend Developer",
    description:
        "Frontend Developer specializing in Angular, React, and Next.js. I build fast, accessible, modern web applications.",
    openGraph: {
        title: "Justine Liwanag - Frontend Developer",
        description: "Angular, React and Next.js developer building fast, accessible web apps.",
        type: "website",
        images: ["/images/profile/justine.jpg"],
    },
};

export const viewport: Viewport = {
    themeColor: "#000000",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${serif.variable}`}>
            <body className="antialiased bg-black text-zinc-50">
                {children}
                <Analytics />
            </body>
        </html>
    );
}
