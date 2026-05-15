import { createFileRoute } from "@tanstack/react-router";
import TTA from "@/assets/Otika.jpg"

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Dominic — Birthday Celebration" },
      { name: "description", content: "Get to know Otika Dominic — the man, the legend, the birthday star." },
    ],
  }),
  component: About,
});

function About() {
  const facts = [
    "Passionate about tech and creativity.",
    "Always Preparing ealry for new oportunity.",
    "Believes consistency creates success.",
    "Turning Ideas into real projects step by step.",
  ];
  return (
    <section className="container mx-auto px-4 py-16 md:py-24">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="relative mx-auto">
          <div className="absolute -inset-4 bg-gradient-gold blur-2xl opacity-30 rounded-full" />
          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-royal border-4 border-primary grid place-items-center font-serif text-7xl text-primary">
            <img src={TTA} alt="Dominic Purchel" width={50} height={50} loading="lazy" className="rounded-full shadow-elegant w-50" /> 
        
          </div>
        </div>
        <div>
          <p className="uppercase tracking-[0.3em] text-xs text-primary mb-3">About the Star</p>
          <h1 className="font-Arial text-5xl md:text-6xl mb-6">Otika Dominic</h1>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Son, brother, friend, and the heart of every gathering. Dominic has spent another year
            spreading laughter, lifting people up, and reminding us what loyalty really looks like.
            This birthday, we celebrate the man whose presence turns ordinary days into stories
            worth telling.
            Ambitious, curious, and always ready to learn. A young developer building skills,chasing growth, and turning ideas into reality step by step. This birthday mark another chapter of progress, discipline, and bigger dreams ahead.
          </p>
          <h2 className="font-Arial text-2xl text-primary mb-4">Fun Facts</h2>
          <ul className="space-y-3">
            {facts.map((f) => (
              <li key={f} className="flex gap-3">
                <span className="text-primary">✦</span>
                <span className="text-foreground/90">{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
