import Link from "next/link";
import { nav, site, whatsappLink } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Icon, WhatsAppIcon } from "@/components/ui/Icon";
import { Logo } from "./Logo";

export function Footer() {
  const socials = Object.entries(site.socials).filter(([, url]) => url);
  const year = new Date().getFullYear();
  return (
    <footer className="relative isolate overflow-hidden bg-ebony pt-20 text-ivory md:pt-28">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-80 w-[70%] -translate-x-1/2 rounded-full bg-burgundy/35 blur-3xl" />
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1.3fr_0.8fr_1fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-sm leading-relaxed text-ivory/70">
              Bespoke African menswear by award-winning designer {site.founder}. Native sets and casual shirts, made to measure for clients across Nigeria and around the world.
            </p>
            {socials.length > 0 && (
              <ul className="mt-6 flex gap-3">
                {socials.map(([name, url]) => (
                  <li key={name}>
                    <a href={url} target="_blank" rel="noopener noreferrer" className="rounded-full border border-ivory/15 px-4 py-2 text-sm capitalize text-ivory/80 transition-colors hover:border-gold hover:text-gold">
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <p className="label text-gold">Explore</p>
            <ul className="mt-5 space-y-3">
              {[{ href: "/", label: "Home" }, ...nav, { href: "/contact", label: "Contact" }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-ivory/75 transition-colors hover:text-gold-light">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label text-gold">Get in touch</p>
            <a href={`mailto:${site.email}`} className="mt-5 block break-all font-display text-[1.7rem] leading-tight text-ivory transition-colors hover:text-gold-light sm:text-3xl">
              {site.email}
            </a>
            <ul className="mt-6 space-y-3 text-ivory/75">
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-gold-light">
                  <WhatsAppIcon className="h-4 w-4 text-gold" /> WhatsApp {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={site.phoneHref} className="inline-flex items-center gap-3 hover:text-gold-light">
                  <Icon name="phone" className="h-4 w-4 text-gold" /> Call {site.phoneDisplay}
                </a>
              </li>
              <li className="inline-flex items-center gap-3">
                <Icon name="pin" className="h-4 w-4 text-gold" /> Studio in {site.studio}
              </li>
              <li className="inline-flex items-center gap-3">
                <Icon name="globe" className="h-4 w-4 text-gold" /> {site.reach}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ivory/10 py-8 text-sm text-ivory/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="font-display italic text-gold/80">{site.tagline}</p>
          <p>
            Website by{" "}
            <a href="https://jaydevstack.com" target="_blank" rel="noopener" className="font-semibold text-ivory/85 underline decoration-gold/50 underline-offset-4 transition-colors hover:text-gold-light hover:decoration-gold">
              JayDev Stack
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
