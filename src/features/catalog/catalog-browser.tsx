"use client";

import { Search, SearchX, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useId, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { cn } from "@/lib/cn";
import { filterCourses } from "@/modules/catalog/search";
import {
  CATEGORY_IDS,
  MODALITIES,
  MODALITY_LABEL,
  type Category,
  type CategoryId,
  type Course,
  type Modality,
} from "@/modules/catalog/types";
import { CourseGrid } from "./course-card";

const isCategory = (v: string | null): v is CategoryId => !!v && (CATEGORY_IDS as readonly string[]).includes(v);
const isModality = (v: string | null): v is Modality => !!v && (MODALITIES as readonly string[]).includes(v);

/** Atualiza a URL sem recarregar a página, para que filtros sejam compartilháveis e sobrevivam ao "voltar". */
function writeParam(key: string, value: string | null) {
  const url = new URL(window.location.href);
  if (value) url.searchParams.set(key, value);
  else url.searchParams.delete(key);
  window.history.replaceState(null, "", `${url.pathname}${url.search}`);
}

export function CatalogBrowser({ courses, categories }: { courses: Course[]; categories: readonly Category[] }) {
  const params = useSearchParams();
  const category = isCategory(params.get("categoria")) ? (params.get("categoria") as CategoryId) : null;
  const modality = isModality(params.get("modalidade")) ? (params.get("modalidade") as Modality) : null;
  const [query, setQuery] = useState(() => params.get("busca") ?? "");
  const searchId = useId();

  const results = useMemo(() => filterCourses(courses, { query, category, modality }), [courses, query, category, modality]);

  // Contagens consideram os demais filtros ativos, para orientar a próxima escolha.
  const { categoryCounts, categoryTotal } = useMemo(() => {
    const base = filterCourses(courses, { query, category: null, modality });
    return {
      categoryCounts: new Map(categories.map((c) => [c.id, base.filter((x) => x.categoryId === c.id).length])),
      categoryTotal: base.length,
    };
  }, [courses, categories, query, modality]);

  const modalityCounts = useMemo(() => {
    const base = filterCourses(courses, { query, category, modality: null });
    return new Map(MODALITIES.map((m) => [m, base.filter((x) => x.modalities.includes(m)).length]));
  }, [courses, query, category]);

  const anyModalityDefined = courses.some((c) => c.modalities.length > 0);
  const hasFilters = Boolean(query || category || modality);

  function updateQuery(value: string) {
    setQuery(value);
    writeParam("busca", value.trim() || null);
  }

  function clearAll() {
    setQuery("");
    window.history.replaceState(null, "", window.location.pathname);
  }

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[15rem_1fr] lg:gap-12">
      <aside aria-label="Filtros do catálogo" className="min-w-0 space-y-8 lg:sticky lg:top-28 lg:self-start">
        <div>
          <label htmlFor={searchId} className="sr-only">
            Buscar treinamento
          </label>
          <div className="relative">
            <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-fg-subtle" />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => updateQuery(e.target.value)}
              placeholder="Buscar por nome ou NR"
              autoComplete="off"
              className="h-11 w-full rounded-md border border-line-strong bg-bg-subtle pr-3 pl-10 text-[0.9375rem] outline-none placeholder:text-fg-disabled focus:border-brand"
            />
          </div>
        </div>

        <FilterGroup title="Categoria">
          <FilterOption label="Todas" count={categoryTotal} active={!category} onSelect={() => writeParam("categoria", null)} />
          {categories.map((c) => (
            <FilterOption
              key={c.id}
              label={c.label}
              count={categoryCounts.get(c.id) ?? 0}
              active={category === c.id}
              onSelect={() => writeParam("categoria", category === c.id ? null : c.id)}
            />
          ))}
        </FilterGroup>

        <FilterGroup title="Modalidade">
          {anyModalityDefined ? (
            <>
              <FilterOption label="Todas" active={!modality} onSelect={() => writeParam("modalidade", null)} />
              {MODALITIES.map((m) => (
                <FilterOption
                  key={m}
                  label={MODALITY_LABEL[m]}
                  count={modalityCounts.get(m) ?? 0}
                  active={modality === m}
                  onSelect={() => writeParam("modalidade", modality === m ? null : m)}
                />
              ))}
            </>
          ) : (
            <p className="text-sm text-fg-subtle lg:pr-2">
              As modalidades serão exibidas conforme forem definidas para cada treinamento.
            </p>
          )}
        </FilterGroup>
      </aside>

      <section aria-labelledby="catalog-results" className="min-w-0">
        <div className="mb-6 flex min-h-10 items-center justify-between gap-4 border-b border-line pb-4">
          <h2 id="catalog-results" className="text-sm text-fg-muted" aria-live="polite" aria-atomic="true">
            <span className="font-medium text-fg">{results.length}</span>{" "}
            {results.length === 1 ? "treinamento encontrado" : "treinamentos encontrados"}
          </h2>
          {hasFilters && (
            <Button variant="ghost" onClick={clearAll} className="h-9 px-3">
              <X aria-hidden className="size-4" /> Limpar filtros
            </Button>
          )}
        </div>
        {results.length > 0 ? (
          <CourseGrid courses={results} />
        ) : (
          <EmptyState
            icon={SearchX}
            title="Nenhum treinamento encontrado"
            description="Tente outro termo de busca ou remova algum filtro."
            action={
              <Button variant="secondary" onClick={clearAll}>
                Limpar filtros
              </Button>
            }
          />
        )}
      </section>
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-3 font-mono text-xs tracking-[0.14em] text-fg-subtle uppercase">{title}</legend>
      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 lg:flex-col lg:gap-0.5">
        {children}
      </div>
    </fieldset>
  );
}

function FilterOption({
  label,
  count,
  active,
  onSelect,
}: {
  label: string;
  count?: number;
  active: boolean;
  onSelect: () => void;
}) {
  const empty = count === 0 && !active;
  return (
    <button
      type="button"
      aria-pressed={active}
      disabled={empty}
      onClick={onSelect}
      className={cn(
        "flex shrink-0 items-center justify-between gap-3 rounded-md border px-3 py-2 text-left text-sm transition-colors",
        "lg:w-full lg:border-transparent",
        active
          ? "border-brand/40 bg-brand/10 text-fg lg:border-brand/30"
          : "border-line-strong text-fg-muted hover:bg-surface hover:text-fg",
        "disabled:cursor-default disabled:text-fg-disabled disabled:hover:bg-transparent",
      )}
    >
      <span className="flex items-center gap-2">
        <span aria-hidden className={cn("hidden size-1.5 rounded-full lg:block", active ? "bg-brand" : "bg-transparent")} />
        {label}
      </span>
      {count !== undefined && <span className="font-mono text-xs text-fg-subtle tabular-nums">{count}</span>}
    </button>
  );
}
