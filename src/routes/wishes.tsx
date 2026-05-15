import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/wishes")({
  head: () => ({
    meta: [
      { title: "Wishes Wall — Otika Dominic" },
      { name: "description", content: "Leave a birthday message for Otika Dominic." },
    ],
  }),
  component: Wishes,
});

type Wish = { name: string; message: string };

function Wishes() {
  const [wishes, setWishes] = useState<Wish[]>([
    { name: "Sweet Mummy", message: "My son, may your light keep shining. Happy birthday!" },
    { name: "Andrew Bruh", message: "Bro, another year of greatness. Cheers to you!" },
    { name: "Clare Urban", message: "The kindest soul I know. Enjoy your day, Dom!" },
  ]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setWishes([{ name, message }, ...wishes]);
    setName("");
    setMessage("");
  }

  return (
    <section className="container mx-auto px-4 py-16 md:py-24">
      <p className="uppercase tracking-[0.3em] text-xs text-primary text-center mb-3">From The Heart</p>
      <h1 className="font-san serif text-5xl md:text-6xl text-center mb-12">Wishes Wall</h1>

      <form onSubmit={submit} className="max-w-xl mx-auto rounded-2xl border border-primary/30 bg-card/50 p-6 backdrop-blur space-y-4">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="w-full bg-background/60 border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-primary"
        />
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Your birthday message..."
          rows={4}
          className="w-full bg-background/60 border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-primary"
        />
        <button className="w-full py-3 rounded-lg bg-gradient-gold text-primary-foreground font-semibold hover:opacity-90 transition">
          Send Wishes
        </button>
      </form>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12 max-w-5xl mx-auto">
        {wishes.map((w, i) => (
          <div key={i} className="rounded-2xl border border-primary/30 bg-card/50 p-6 backdrop-blur">
            <p className="text-foreground/90 italic mb-3">"{w.message}"</p>
            <p className="text-primary font-semibold">— {w.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
