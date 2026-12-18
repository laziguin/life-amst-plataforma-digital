import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { getCategoryLabel } from "@/modules/catalog/categories";
import type { Course } from "@/modules/catalog/types";
import { CourseMeta } from "./course-meta";

/** Cartão de treinamento. A área inteira é clicável via link estendido, mantendo um único alvo para leitores de tela. */
export function CourseCard({ course, headingLevel = "h3" }: { course: Course; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  const title = course.norm ? course.title.replace(`${course.norm.code} — `, "") : course.title;

  return (
    <article className="group relative flex h-full flex-col rounded-lg border border-line bg-surface p-6 transition-[border-color,background-color] duration-200 hover:border-line-strong hover:bg-surface-raised">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-xs tracking-wider text-brand">{course.norm?.code ?? getCategoryLabel(course.categoryId)}</span>
        {course.norm && <span className="text-xs text-fg-subtle">{getCategoryLabel(course.categoryId)}</span>}
      </div>
      <Heading className="mt-4 text-lg leading-snug font-semibold text-balance">
        <Link href={`/cursos/${course.slug}`} className="after:absolute after:inset-0 after:rounded-lg">
          {title}
        </Link>
      </Heading>
      <p className="mt-2 text-sm text-pretty text-fg-muted">{course.summary}</p>
      <div className="mt-auto flex items-end justify-between gap-4 pt-6">
        <CourseMeta course={course} />
        <ArrowRight
          aria-hidden
          className="size-5 shrink-0 text-fg-subtle transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:text-brand"
        />
      </div>
    </article>
  );
}

export function CourseGrid({ courses }: { courses: Course[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {courses.map((course) => (
        <li key={course.slug}>
          <CourseCard course={course} headingLevel="h2" />
        </li>
      ))}
    </ul>
  );
}
