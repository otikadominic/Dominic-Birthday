import { createFileRoute } from "@tanstack/react-router";
import TTA from "@/assets/TTA.jpg";
import Dominic from "@/assets/Otika.jpg"

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Otika Dominic" },
      { name: "description", content: "Photo memories of Otika Dominic through the years." },
    ],
  }),
  component: Gallery,
});

function Gallery() {
  const items = Array.from({ length: 9 }, (_, i) => i);
  return (
    <section className="container mx-auto px-4 py-16 md:py-24">
      <p className="uppercase tracking-[0.3em] text-xs text-primary text-center mb-3">Memories</p>
      <h1 className="font-Arial text-5xl md:text-6xl text-center mb-12">Through The Years</h1>
      <div className="columns-2 md:columns-3 gap-4 max-w-5xl mx-auto space-y-4">
        {items.map((i) => (
          <div
            key={i}
            className="break-inside-avoid rounded-2xl overflow-hidden border border-primary/30 bg-gradient-royal aspect-[3/4] grid place-items-center"
      
            style={{ aspectRatio: i % 3 === 0 ? "3/4" : i % 3 === 1 ? "1/1" : "4/5" }}
          >
            <span className="font-san serif text-4xl text-primary/60">
            <img src={Dominic} alt="Business Savings Group meeting" width={1280} height={896} loading="lazy" className="rounded-3xl shadow-elegant w-full" /> {i + 1}</span>
          </div>
        ))}
      </div>
      <p className="text-center text-sm text-muted-foreground mt-8">
        Happy Birthday, junior 🎉🎂
Wishing you success, good health, happiness, and growth in everything you do. Keep building, keep learning, and keep shining. Your future is bright 💻
      </p>
    </section>
  );
}
