import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

/*
 * Campos de formulário acessíveis: rótulo associado, dica e erro ligados via aria-describedby,
 * aria-invalid para leitores de tela e estados visuais de foco/erro/desabilitado.
 */

const controlBase =
  "w-full rounded-md border bg-bg-subtle px-3.5 text-[0.9375rem] text-fg placeholder:text-fg-disabled " +
  "transition-[border-color,box-shadow] duration-150 outline-none " +
  "focus:border-brand focus:shadow-[0_0_0_3px_color-mix(in_oklab,var(--color-brand)_22%,transparent)] " +
  "disabled:cursor-not-allowed disabled:text-fg-disabled";

function controlClasses(invalid: boolean, className?: string) {
  return cn(
    controlBase,
    invalid ? "border-danger/80 focus:border-danger" : "border-line-strong hover:border-fg-subtle/60",
    className,
  );
}

interface FieldShellProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}

function describedBy(id: string, hint?: string, error?: string) {
  return [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
}

function FieldShell({ id, label, required, hint, error, children, className }: FieldShellProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-medium text-fg">
        {label}
        {required ? (
          <span aria-hidden className="ml-0.5 text-brand">
            *
          </span>
        ) : (
          <span className="ml-1.5 text-xs font-normal text-fg-subtle">(opcional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-fg-subtle">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-xs font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

type BaseFieldProps = {
  name: string;
  label: string;
  hint?: string;
  error?: string;
  className?: string;
};

export function TextField({
  name,
  label,
  hint,
  error,
  required,
  className,
  ...props
}: BaseFieldProps & Omit<ComponentProps<"input">, "name" | "className">) {
  const id = `field-${name}`;
  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error} className={className}>
      <input
        id={id}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={controlClasses(Boolean(error), "h-11")}
        {...props}
      />
    </FieldShell>
  );
}

export function TextAreaField({
  name,
  label,
  hint,
  error,
  required,
  className,
  ...props
}: BaseFieldProps & Omit<ComponentProps<"textarea">, "name" | "className">) {
  const id = `field-${name}`;
  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error} className={className}>
      <textarea
        id={id}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={controlClasses(Boolean(error), "min-h-36 resize-y py-3 leading-relaxed")}
        {...props}
      />
    </FieldShell>
  );
}

export function SelectField({
  name,
  label,
  hint,
  error,
  required,
  className,
  options,
  placeholder = "Selecione",
  ...props
}: BaseFieldProps &
  Omit<ComponentProps<"select">, "name" | "className"> & {
    options: readonly { value: string; label: string }[];
    placeholder?: string;
  }) {
  const id = `field-${name}`;
  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error} className={className}>
      <div className="relative">
        <select
          id={id}
          name={name}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, hint, error)}
          className={controlClasses(Boolean(error), "h-11 appearance-none pr-10")}
          {...props}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <svg
          aria-hidden
          viewBox="0 0 16 16"
          className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-fg-subtle"
        >
          <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    </FieldShell>
  );
}

export function CheckboxField({
  name,
  children,
  error,
  className,
  ...props
}: { name: string; children: ReactNode; error?: string; className?: string } & Omit<
  ComponentProps<"input">,
  "name" | "className" | "type" | "children"
>) {
  const id = `field-${name}`;
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <div className="flex items-start gap-3">
        <input
          id={id}
          name={name}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            "mt-0.5 size-[1.125rem] shrink-0 cursor-pointer appearance-none rounded-sm border bg-bg-subtle",
            "grid place-content-center transition-colors",
            "before:size-2.5 before:scale-0 before:bg-brand-ink before:transition-transform before:[clip-path:polygon(14%_44%,0_65%,50%_100%,100%_16%,80%_0%,43%_62%)]",
            "checked:border-brand checked:bg-brand checked:before:scale-100",
            error ? "border-danger/80" : "border-line-strong",
          )}
          {...props}
        />
        <label htmlFor={id} className="cursor-pointer text-sm leading-relaxed text-fg-muted">
          {children}
        </label>
      </div>
      {error && (
        <p id={`${id}-error`} className="pl-[1.875rem] text-xs font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
