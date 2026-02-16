import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import FeatureCards from "@/components/FeatureCards";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Nav />
      <main className="mx-auto max-w-6xl px-6">
        <Hero />
        <div className="mx-auto max-w-6xl px-6">
          <div className="h-px bg-slate-200 opacity-40" />
        </div>

        <FeatureCards />
      </main>
      <Footer />
    </div>
  );
}
