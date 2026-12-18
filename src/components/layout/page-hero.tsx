import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";

interface Crumb {
  label: string;
  href?: string;
}

/** Abertura padrão das páginas internas: trilha de navegação, título e descrição. */
export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs = [],
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  breadcrumbs?: Crumb[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div aria-hidden className="bg-grid mask-fade-b absolute inset-0 opacity-40" />
      <Container className="relative pt-10 pb-14 md:pt-14 md:pb-20">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Trilha de navegação" className="mb-10">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-fg-subtle">
              <li>
                <Link href="/" className="hover:text-fg">
                  Início
                </Link>
              </li>
              {breadcrumbs.map((crumb) => (
                <li key={crumb.label} className="flex items-center gap-2">
                  <span aria-hidden>/</span>
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-fg">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-fg-muted">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="max-w-3xl motion-safe:animate-rise">
          {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
          <h1 className="text-headline font-semibold text-balance md:text-[3.25rem]">{title}</h1>
          {description && <p className="mt-5 max-w-2xl text-lg text-pretty text-fg-muted">{description}</p>}
        </div>
        {children && <div className="mt-10">{children}</div>}
      </Container>
    </section>
  );
}
