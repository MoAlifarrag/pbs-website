import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Features from "@/components/Features";
import AboutPreview from "@/components/AboutPreview";
import RecentProjects from "@/components/RecentProjects";
import CTA from "@/components/CTA";

export default function Home() {
    return (
        <main className="min-h-screen">
            <Hero />
            <Stats />
            <AboutPreview />
            <Features />
            <RecentProjects />
            <CTA />
        </main>
    );
}
