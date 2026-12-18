import { Container } from "@/components/ui/container";
import { LEGAL_NAV, MAIN_NAV, PLATFORM_ENTRY } from "@/content/navigation";
import { SITE } from "@/content/site";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { Logo } from "./logo";

export function SiteFooter() {
  const { contact, social, legalName, cnpj } = SITE;
  const explore = MAIN_NAV.filter((i) => i.href !== "/");

  return (
    <footer className="mt-auto border-t border-line bg-bg-subtle">
      <Container className="grid gap-12 py-14 md:grid-cols-12 md:py-16">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-5 max-w-sm text-sm text-pretty text-fg-muted">{SITE.description}</p>
        </div>

        <nav aria-label="Rodapé" className="md:col-span-4">
          <p className="font-mono text-xs tracking-[0.14em] text-fg-subtle uppercase">Navegação</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            {[...explore, PLATFORM_ENTRY].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-fg-muted transition-colors hover:text-fg">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="font-mono text-xs tracking-[0.14em] text-fg-subtle uppercase">Contato</p>
          <ul className="mt-4 space-y-2.5 text-sm text-fg-muted">
            {contact.email && (
              <li>
                <a href={`mailto:${contact.email}`} className="transition-colors hover:text-fg">
                  {contact.email}
                </a>
              </li>
            )}
            {contact.phone && <li>{contact.phone}</li>}
            {contact.address && <li>{contact.address}</li>}
            <li>
              <Link href="/contato" className="text-brand transition-colors hover:text-brand-soft">
                Enviar mensagem
              </Link>
            </li>
          </ul>
          {social.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {social.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-fg-muted hover:text-fg">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-col gap-3 py-6 text-xs text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {legalName ?? SITE.name}
            {cnpj && <> · CNPJ {cnpj}</>}
          </p>
          <ul className="flex gap-5">
            {LEGAL_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-fg">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}

/** Ano corrente em cache (renovado diariamente) — compatível com o prerender estático. */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
