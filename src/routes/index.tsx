import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Work } from "@/components/Work";
import { HowItWorks } from "@/components/HowItWorks";
import { Packages } from "@/components/Packages";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Haziq — AI UGC Ad Creator" },
      {
        name: "description",
        content:
          "Scroll-stopping, real-feeling video ads for brands, made with AI. Fast delivery, no creators or shoots needed.",
      },
      { property: "og:title", content: "Haziq — AI UGC Ad Creator" },
      {
        property: "og:description",
        content:
          "Scroll-stopping, real-feeling video ads for brands, made with AI. Fast delivery, no creators or shoots needed.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <Navbar />
      <main className="overflow-x-clip">
        <Hero />
        <About />
        <Services />
        <Work />
        <HowItWorks />
        <Packages />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
