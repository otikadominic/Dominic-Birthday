import { createFileRoute } from "@tanstack/react-router";
import { Calendar, Clock, MapPin, Shirt, Music, Gift } from "lucide-react";

export const Route = createFileRoute("/party")({
  head: () => ({
    meta: [
      { title: "Party Details — Otika Dominic Birthday" },
      { name: "description", content: "Date, time, venue, and dress code for the celebration." },
    ],
  }),
  component: Party,
});

function Party() {
  const items = [
    { Icon: Calendar, t: "Date", d: "Friday, May 15" },
    { Icon: Clock, t: "Time", d: "6:00 PM till late" },
    { Icon: MapPin, t: "Venue", d: "Urban King, Gulu City" },
    { Icon: Shirt, t: "Dress Code", d: "Red, Black & Gold — be regal" },
    { Icon: Music, t: "Entertainment", d: "Live DJ scratch, Dance Party & Board Games" },
    { Icon: Gift, t: "Gifts", d: "Your presence is the best present" },
  ];
  return (
    <section className="container mx-auto px-4 py-16 md:py-24">
      <p className="uppercase tracking-[0.3em] text-xs text-primary text-center mb-3">The Details</p>
      <h1 className="font-san serif text-5xl md:text-6xl text-center mb-12">Party Details</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {items.map(({ Icon, t, d }) => (
          <div key={t} className="rounded-2xl border border-primary/30 bg-card/50 p-8 backdrop-blur hover:shadow-[var(--shadow-gold)] transition-shadow">
            <Icon className="h-8 w-8 text-primary mb-4" />
            <h3 className="font-serif text-2xl mb-2">{t}</h3>
            <p className="text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
      <div className="mt-16 rounded-3xl overflow-hidden border border-primary/30 max-w-5xl mx-auto">
        <iframe
          title="Venue Map"
          src="https://www.openstreetmap.org/export/embed.html?bbox=3.36%2C6.45%2C3.42%2C6.50&layer=mapnik"
          className="w-full h-80"
        />
      </div>
    </section>
  );
}
