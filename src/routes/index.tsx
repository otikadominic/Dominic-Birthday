import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Otika Dominic Celebration" },
      { name: "description", content: " Today is your special day, A day of Joy, gratitude, Laughter, and celebration making another year of growth, experiences, and new beginning. May your birthday be filled with happiness, a good memories, and positive energy as you step into a brighter chapter ahead" },
    ],
  }),
  component: Home,
});

function useCountdown(target: Date) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const i = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(i);
  }, []);
  const diff = Math.max(0, target.getTime() - now.getTime());
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff / 3600000) % 24);
  const m = Math.floor((diff / 60000) % 60);
  const s = Math.floor((diff / 1000) % 60);
  return { d, h, m, s };
}

function Home() {
  const target = new Date(new Date().getFullYear(), 11, 20, 18, 0);
  const { d, h, m, s } = useCountdown(target);
  const cells = [
    { v: d, l: "Days" },
    { v: h, l: "Hours" },
    { v: m, l: "Minutes" },
    { v: s, l: "Seconds" },
  ];
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-20 md:py-32 text-center">
          <p className="uppercase tracking-[0.4em] text-xs text-primary mb-6">You're Invited</p>
          <h1 className="font-san serif text-6xl md:text-8xl leading-tight">
            <span className="block text-foreground">Otika</span>
            <span className="block bg-gradient-gold bg-clip-text text-transparent">Dominic</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
            Today is your special day, A day of Joy, gratitude, Laughter, and celebration making another year of growth, experiences, and new beginning. May your birthday be filled with happiness, a good memories, and positive energy as you step into a brighter chapter ahead"
            {/* A royal red &amp; gold birthday celebration. Join us for an unforgettable evening of music, joy, and memories. */}
          </p>

          <div className="mt-12 grid grid-cols-4 gap-3 max-w-2xl mx-auto">
            {cells.map((c) => (
              <div key={c.l} className="rounded-xl border border-primary/30 bg-card/60 backdrop-blur p-4 md:p-6">
                <div className="font-serif text-3xl md:text-5xl text-primary">{String(c.v).padStart(2, "0")}</div>
                <div className="text-[10px] md:text-xs uppercase tracking-widest text-muted-foreground mt-1">{c.l}</div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <Link to="/rsvp" className="px-8 py-3 rounded-full bg-gradient-white text-primary font-semibold shadow-[var(--shadow-gold)] hover:scale-105 transition-transform hover:bg-primary transition-colors text-white">
              RSVP Now
            </Link>
            <Link to="/party" className="px-8 py-3 rounded-full border border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
              View Details
            </Link>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 grid md:grid-cols-3 gap-6">
        {[
          { t: "Elegance", d: "Dress in your finest red, black, or gold attire." },
          { t: "Music & Dance", d: "Live DJ, dance floor, and surprise performances." },
          { t: "Feast", d: "A curated menu of local delicacies and signature cocktails." },
        ].map((f) => (
          <div key={f.t} className="rounded-2xl border border-primary/20 bg-card/40 p-8 backdrop-blur hover:border-primary/60 transition-colors">
            <h3 className="font-Arial f text-2xl text-primary mb-2">{f.t}</h3>
            <p className="text-muted-foreground">{f.d}</p>
          </div>
        ))}
      </section>
    </>
  );
}
