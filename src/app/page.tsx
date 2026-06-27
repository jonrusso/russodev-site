import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/hero/Hero";
import ClientTicker from "@/components/primitives/ClientTicker";
import Work from "@/components/work/Work";

/**
 * Phase 1 composition (BUILD-SOP §6, sections 1–4):
 *   Foundation (Nav/Footer/shell) + Hero + Client Ticker + Selected Work.
 * Phase 2 (Workflow, Services, About, Request form, full Footer) lands later.
 */
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ClientTicker />
        <Work />
      </main>
      <Footer />
    </>
  );
}
