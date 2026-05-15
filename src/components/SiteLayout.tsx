import { Link, Outlet } from "@tanstack/react-router";
import { Instagram, Youtube, Facebook, Twitter, MessageCircle, Mail } from "lucide-react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Dominic" },
  { to: "/party", label: "Party Details" },
  { to: "/gallery", label: "Gallery" },
  { to: "/wishes", label: "Wishes" },
  { to: "/rsvp", label: "RSVP" },
] as const;

const socials = [
  { href: "https://wa.me/0000000000", label: "WhatsApp", Icon: MessageCircle },
  { href: "https://instagram.com/", label: "Instagram", Icon: Instagram },
  { href: "https://youtube.com/", label: "YouTube", Icon: Youtube },
  { href: "https://facebook.com/", label: "Facebook", Icon: Facebook },
  { href: "https://twitter.com/", label: "X / Twitter", Icon: Twitter },
  { href: "mailto:hello@example.com", label: "Email", Icon: Mail },
];

export function SiteLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <Link to="/" className="font-san serif text-2xl tracking-wide text-primary">
            Otika Dominic
          </Link>
          <nav className="hidden md:flex gap-6 text-sm">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="text-foreground/80 hover:text-primary transition-colors"
                activeProps={{ className: "text-primary font-semibold" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="md:hidden flex flex-wrap gap-3 px-4 pb-3 text-xs">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-foreground/70 hover:text-primary"
              activeProps={{ className: "text-primary font-semibold" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border mt-16">
        <div className="container mx-auto px-4 py-10 flex flex-col items-center gap-6">
          <h3 className="font-san serif text-2xl text-primary">Celebrate with Dominic</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="h-11 w-11 grid place-items-center rounded-full border border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Otika Dominic Birthday Celebration. Made with love.
          </p>
        </div>
      </footer>
    </div>
  );
}
