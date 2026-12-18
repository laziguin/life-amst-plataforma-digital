"use client";

import { SelectField, TextAreaField, TextField } from "@/components/ui/field";
import { submitContact } from "./actions";
import { AntiBotFields, ConsentField, SubmitFeedback, SubmitRow, SuccessPanel } from "./form-parts";
import { CONTACT_SUBJECTS, contactSchema } from "./schema";
import { useLeadForm } from "./use-lead-form";

export function ContactForm({ defaultSubject }: { defaultSubject?: string }) {
  const { state, pending, errors, values, formRef, startedAtRef, formKey, formProps } = useLeadForm(submitContact, contactSchema);

  if (state.status === "success") {
    return (
      <SuccessPanel title="Mensagem enviada">
        Recebemos sua mensagem e responderemos pelo e-mail informado.
      </SuccessPanel>
    );
  }

  return (
    <form key={formKey} ref={formRef} {...formProps} className="relative space-y-6" aria-label="Formulário de contato">
      <AntiBotFields startedAtRef={startedAtRef} />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField name="name" label="Nome" required autoComplete="name" defaultValue={values.name} error={errors.name} />
        <TextField
          name="email"
          label="E-mail"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          defaultValue={values.email}
          error={errors.email}
        />
        <TextField
          name="phone"
          label="Telefone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="(00) 00000-0000"
          defaultValue={values.phone}
          error={errors.phone}
        />
        <TextField
          name="company"
          label="Empresa"
          autoComplete="organization"
          defaultValue={values.company}
          error={errors.company}
        />
        <SelectField
          name="subject"
          label="Assunto"
          required
          options={CONTACT_SUBJECTS}
          defaultValue={values.subject ?? defaultSubject ?? ""}
          error={errors.subject}
          className="sm:col-span-2"
        />
        <TextAreaField
          name="message"
          label="Mensagem"
          required
          maxLength={3000}
          defaultValue={values.message}
          error={errors.message}
          className="sm:col-span-2"
        />
      </div>
      <ConsentField error={errors.consent} defaultChecked={values.consent === "on"} />
      <SubmitFeedback state={state} />
      <SubmitRow pending={pending} label="Enviar mensagem" />
    </form>
  );
}
