"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { MAIN_NAV, PLATFORM_ENTRY } from "@/content/navigation";
import { cn } from "@/lib/cn";
import { Logo } from "./logo";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Fundo e borda aparecem após o início da rolagem; listener passivo para não bloquear o scroll.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menu móvel: trava a rolagem do conteúdo e fecha com Esc.
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const solid = scrolled || menuOpen;

  return (
    <>
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
        solid ? "border-line bg-bg/85 backdrop-blur-md" : "border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-6 lg:h-[4.5rem]">
        <Logo />

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {MAIN_NAV.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative rounded-md px-2.5 py-2 text-sm transition-colors xl:px-3",
                      active ? "text-fg" : "text-fg-muted hover:text-fg",
                    )}
                  >
                    {item.label}
                    {active && (
                      <span aria-hidden className="absolute inset-x-2.5 -bottom-[1.0625rem] h-px bg-brand xl:inset-x-3" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink
            href={PLATFORM_ENTRY.href}
            variant="secondary"
            className="max-sm:hidden"
            trailingIcon={<ArrowUpRight className="size-4" />}
          >
            {PLATFORM_ENTRY.label}
          </ButtonLink>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-md border border-line-strong text-fg lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </Container>
    </header>

      {/* Fora do <header>: o backdrop-filter dele criaria um bloco de contenção para elementos fixed. */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-line bg-bg lg:hidden"
      >
        <Container className="flex min-h-full flex-col py-6">
          <nav aria-label="Navegação principal (móvel)">
            <ul className="divide-y divide-line">
              {MAIN_NAV.map((item, index) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href} className="motion-safe:animate-rise" style={{ animationDelay: `${index * 30}ms` }}>
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={active ? "page" : undefined}
                      className="flex items-baseline justify-between gap-4 py-4"
                    >
                      <span className={cn("text-xl font-medium", active ? "text-brand" : "text-fg")}>{item.label}</span>
                      {item.description && (
                        <span className="hidden text-right text-sm text-fg-subtle sm:block">{item.description}</span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="mt-auto pt-8">
            <ButtonLink
              href={PLATFORM_ENTRY.href}
              onClick={closeMenu}
              size="lg"
              variant="secondary"
              className="w-full"
              trailingIcon={<ArrowUpRight className="size-4" />}
            >
              {PLATFORM_ENTRY.label}
            </ButtonLink>
          </div>
        </Container>
      </div>
    </>
  );
}
