import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Cursor from "@/components/ui/Cursor";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <>
            <Cursor />
            <div aria-hidden="true" className="noise pointer-events-none fixed inset-0 z-[5] opacity-[0.045] mix-blend-overlay" />
            <Header />
            <main>
                <Hero />
                <About />
                <Experience />
                <Projects />
                <Skills />
                <Contact />
            </main>
            <Footer />
        </>
    );
}
