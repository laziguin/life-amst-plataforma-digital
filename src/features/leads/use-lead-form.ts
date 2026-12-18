"use client";

import { useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import type { z } from "zod";
import { INITIAL_LEAD_STATE, type LeadFormState } from "./form-state";
import { toFieldErrors, type FieldErrors } from "./schema";

type Action = (prev: LeadFormState, formData: FormData) => Promise<LeadFormState>;

/**
 * Orquestra um formulário de solicitação:
 * - validação imediata no cliente com o mesmo esquema do servidor;
 * - envio via Server Action (o servidor valida de novo — é a fonte de verdade);
 * - preservação dos valores digitados quando o envio não é concluído;
 * - foco no primeiro campo inválido e limpeza do erro conforme o usuário corrige.
 */
export function useLeadForm(action: Action, schema: z.ZodType) {
  const [state, formAction, pending] = useActionState(action, INITIAL_LEAD_STATE);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [seenState, setSeenState] = useState(state);
  // Remonta o formulário a cada resultado: garante que todos os campos (inclusive <select>)
  // voltem com os valores preservados, já que o React reinicia formulários após a action.
  const [formKey, setFormKey] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);
  const startedAtRef = useRef<HTMLInputElement>(null);

  // Sincroniza erros do servidor quando chega um novo resultado (ajuste de estado durante o render).
  if (state !== seenState) {
    setSeenState(state);
    setErrors(state.status === "invalid" ? state.fieldErrors : {});
    setFormKey((k) => k + 1);
  }

  // Marca o início do preenchimento (proteção anti-robô). Feito no cliente, após a montagem.
  useEffect(() => {
    if (startedAtRef.current && !startedAtRef.current.value) {
      startedAtRef.current.value = String(Date.now());
    }
  });

  useEffect(() => {
    if (state.status === "invalid") focusFirstInvalid(formRef.current);
  }, [state]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      event.preventDefault();
      setErrors(toFieldErrors(parsed.error));
      requestAnimationFrame(() => focusFirstInvalid(formRef.current));
    }
  }

  function onChange(event: FormEvent<HTMLFormElement>) {
    const target = event.target as HTMLInputElement;
    if (target.name && errors[target.name]) {
      setErrors(({ [target.name]: _removed, ...rest }) => {
        void _removed;
        return rest;
      });
    }
  }

  const values = "values" in state ? state.values : {};

  return { state, pending, errors, values, formRef, startedAtRef, formKey, formProps: { action: formAction, onSubmit, onChange, noValidate: true } };
}

function focusFirstInvalid(form: HTMLFormElement | null) {
  form?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
}
