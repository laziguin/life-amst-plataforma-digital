type ClassValue = string | false | null | undefined;

/** Junta classes condicionais. Suficiente para o projeto; evita dependência extra. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
