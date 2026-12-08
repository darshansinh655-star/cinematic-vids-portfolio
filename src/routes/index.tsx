import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Work } from "@/components/site/Work";
import { Services, Process, Gear, About } from "@/components/site/Sections";
import { Contact, Footer, ContactFab } from "@/components/site/Contact";
import { BehindTheScenes } from "@/components/site/BehindTheScenes";

const TITLE = "Mayur | Cinematographer & Video Editor in Vadodara";
const DESC =
  "Cinematic Vids by Mayur: cinematography, editing and color grading for reels, events and short films in Vadodara, India.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Cinematic Vids",
          founder: { "@type": "Person", name: "Mayur", jobTitle: "Cinematographer & Video Editor" },
          telephone: "+918780461102",
          email: "cinematicvids01@gmail.com",
          address: { "@type": "PostalAddress", addressLocality: "Vadodara", addressCountry: "IN" },
          sameAs: ["https://www.instagram.com/cinematic.vids"],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div className="grain min-h-screen overflow-x-hidden bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Work />
        <Services />
        <Process />
        <Gear />
        <About />
        <Contact />
        <BehindTheScenes />
      </main>
      <Footer />
      <ContactFab />
    </div>
  );
}
