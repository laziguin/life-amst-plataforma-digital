"use client";

import { CheckCircle2, LoaderCircle, TriangleAlert } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, type RefObject } from "react";
import { Button } from "@/components/ui/button";
import { CheckboxField } from "@/components/ui/field";
import { SITE, hasAnyContactChannel } from "@/content/site";
import type { LeadFormState } from "./form-state";

/** Campos invisíveis anti-robô. O honeypot fica fora da tela e fora da ordem de tabulação. */
export function AntiBotFields({ startedAtRef }: { startedAtRef: RefObject<HTMLInputElement | null> }) {
  return (
    <>
      <input ref={startedAtRef} type="hidden" name="startedAt" defaultValue="" />
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Não preencha este campo</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
    </>
  );
}

export function ConsentField({ error, defaultChecked }: { error?: string; defaultChecked?: boolean }) {
  return (
    <CheckboxField name="consent" error={error} defaultChecked={defaultChecked}>
      Autorizo a {SITE.name} a utilizar os dados informados exclusivamente para responder a esta solicitação,
      conforme a{" "}
      <Link href="/privacidade" className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-brand">
        Política de Privacidade
      </Link>
      .
    </CheckboxField>
  );
}

export function SubmitRow({ pending, label }: { pending: boolean; label: string }) {
  return (
    <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-xs text-fg-subtle">
        Campos marcados com <span className="text-brand">*</span> são obrigatórios.
      </p>
      <Button type="submit" size="lg" disabled={pending} aria-disabled={pending} className="sm:min-w-44">
        {pending ? (
          <>
            <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden />
            Enviando…
          </>
        ) : (
          label
        )}
      </Button>
    </div>
  );
}

/** Mensagens de falha. Mantém o formulário preenchido para o usuário tentar novamente. */
export function SubmitFeedback({ state }: { state: LeadFormState }) {
  if (state.status === "unavailable") {
    return (
      <div role="alert" className="flex gap-3 rounded-md border border-warning/30 bg-warning-deep/40 p-4 text-sm">
        <TriangleAlert className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden />
        <div className="space-y-1 text-fg-muted">
          <p className="font-medium text-fg">O envio online ainda não está habilitado.</p>
          <p>
            Sua mensagem <strong className="font-medium text-fg">não foi enviada</strong>.{" "}
            {hasAnyContactChannel()
              ? "Por favor, utilize um dos canais de contato informados nesta página."
              : "Os canais de atendimento serão publicados em breve."}
          </p>
        </div>
      </div>
    );
  }
  if (state.status === "error") {
    return (
      <div role="alert" className="flex gap-3 rounded-md border border-danger/30 bg-danger-deep/50 p-4 text-sm">
        <TriangleAlert className="mt-0.5 size-4 shrink-0 text-danger" aria-hidden />
        <div className="space-y-1 text-fg-muted">
          <p className="font-medium text-fg">Não foi possível enviar agora.</p>
          <p>Ocorreu uma falha temporária. Seus dados foram mantidos — tente novamente em instantes.</p>
        </div>
      </div>
    );
  }
  if (state.status === "invalid") {
    return (
      <p role="alert" className="text-sm font-medium text-danger">
        Revise os campos destacados para continuar.
      </p>
    );
  }
  return null;
}

export function SuccessPanel({ title, children }: { title: string; children: React.ReactNode }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => headingRef.current?.focus(), []);
  return (
    <div role="status" className="rounded-lg border border-brand/30 bg-brand-deep/30 p-8 motion-safe:animate-rise">
      <CheckCircle2 className="size-8 text-brand" aria-hidden />
      <h3 ref={headingRef} tabIndex={-1} className="mt-5 text-xl font-semibold outline-none">
        {title}
      </h3>
      <div className="mt-2 text-fg-muted">{children}</div>
    </div>
  );
}
