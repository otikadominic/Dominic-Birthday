import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/rsvp")({
  head: () => ({
    meta: [
      { title: "RSVP — Otika Dominic Birthday" },
      { name: "description", content: "Confirm your attendance for Dominic's birthday celebration." },
    ],
  }),
  component: Rsvp,
});

function Rsvp() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", guests: "1", attending: "yes", notes: "" });

  function update<K extends keyof typeof form>(k: K, v: string) {
    setForm({ ...form, [k]: v });
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <section className="container mx-auto px-4 py-24 text-center">
        <h1 className="font-serif text-5xl text-primary mb-4">Thank you, {form.name}!</h1>
        <p className="text-muted-foreground max-w-md mx-auto">
          Your RSVP is received. Dominic can't wait to celebrate with you on December 20.
        </p>
      </section>
    );
  }

  return (
    <section className="container mx-auto px-4 py-16 md:py-24">
      <p className="uppercase tracking-[0.3em] text-xs text-primary text-center mb-3">Confirm Attendance</p>
      <h1 className="font-serif text-5xl md:text-6xl text-center mb-12">RSVP</h1>
      <form onSubmit={submit} className="max-w-xl mx-auto rounded-2xl border border-primary/30 bg-card/50 p-8 backdrop-blur space-y-5">
        <div>
          <label className="block text-sm mb-2 text-primary">Full Name</label>
          <input required value={form.name} onChange={(e) => update("name", e.target.value)} className="w-full bg-background/60 border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-primary" />
        </div>
        <div>
          <label className="block text-sm mb-2 text-primary">Email</label>
          <input required type="email" value={form.email} onChange={(e) => update("email", e.target.value)} className="w-full bg-background/60 border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-primary" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-2 text-primary">Guests</label>
            <input type="number" min={1} max={10} value={form.guests} onChange={(e) => update("guests", e.target.value)} className="w-full bg-background/60 border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm mb-2 text-primary">Attending?</label>
            <select value={form.attending} onChange={(e) => update("attending", e.target.value)} className="w-full bg-background/60 border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-primary">
              <option value="yes">Yes, I'll be there</option>
              <option value="maybe">Maybe</option>
              <option value="no">Sorry, can't make it</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm mb-2 text-primary">Dietary notes / Message</label>
          <textarea rows={4} value={form.notes} onChange={(e) => update("notes", e.target.value)} className="w-full bg-background/60 border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-primary" />
        </div>
        <button className="w-full py-3 rounded-lg bg-gradient-gold text-primary-foreground font-semibold hover:opacity-90 transition">
          Send RSVP
        </button>
      </form>
    </section>
  );
}
