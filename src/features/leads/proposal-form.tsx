"use client";

import { SelectField, TextAreaField, TextField } from "@/components/ui/field";
import { MODALITIES, MODALITY_LABEL } from "@/modules/catalog/types";
import { submitProposal } from "./actions";
import { AntiBotFields, ConsentField, SubmitFeedback, SubmitRow, SuccessPanel } from "./form-parts";
import { TEAM_SIZES, proposalSchema } from "./schema";
import { useLeadForm } from "./use-lead-form";

const MODALITY_OPTIONS = MODALITIES.map((m) => ({ value: m, label: MODALITY_LABEL[m] }));

export function ProposalForm() {
  const { state, pending, errors, values, formRef, startedAtRef, formKey, formProps } = useLeadForm(submitProposal, proposalSchema);

  if (state.status === "success") {
    return (
      <SuccessPanel title="Solicitação recebida">
        Nossa equipe vai analisar a necessidade da sua empresa e retornar pelo e-mail ou telefone informados.
      </SuccessPanel>
    );
  }

  return (
    <form key={formKey} ref={formRef} {...formProps} className="relative space-y-6" aria-label="Solicitação de proposta">
      <AntiBotFields startedAtRef={startedAtRef} />
      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-4 font-mono text-xs tracking-[0.14em] text-fg-subtle uppercase sm:col-span-2">
          Contato
        </legend>
        <TextField name="name" label="Nome" required autoComplete="name" defaultValue={values.name} error={errors.name} />
        <TextField name="role" label="Cargo" autoComplete="organization-title" defaultValue={values.role} error={errors.role} />
        <TextField
          name="email"
          label="E-mail corporativo"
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
          required
          autoComplete="tel"
          inputMode="tel"
          placeholder="(00) 00000-0000"
          defaultValue={values.phone}
          error={errors.phone}
        />
      </fieldset>
      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-4 font-mono text-xs tracking-[0.14em] text-fg-subtle uppercase sm:col-span-2">
          Empresa e necessidade
        </legend>
        <TextField
          name="company"
          label="Empresa"
          required
          autoComplete="organization"
          defaultValue={values.company}
          error={errors.company}
        />
        <TextField
          name="location"
          label="Cidade / UF"
          autoComplete="address-level2"
          defaultValue={values.location}
          error={errors.location}
        />
        <SelectField
          name="teamSize"
          label="Pessoas a capacitar"
          options={TEAM_SIZES}
          defaultValue={values.teamSize ?? ""}
          error={errors.teamSize}
        />
        <SelectField
          name="modality"
          label="Modalidade preferida"
          options={MODALITY_OPTIONS}
          defaultValue={values.modality ?? ""}
          error={errors.modality}
          hint="A viabilidade depende das exigências de cada treinamento."
        />
        <TextAreaField
          name="message"
          label="Quais treinamentos ou soluções sua empresa precisa?"
          required
          maxLength={3000}
          placeholder="Ex.: normas envolvidas, funções dos colaboradores, prazos desejados."
          defaultValue={values.message}
          error={errors.message}
          className="sm:col-span-2"
        />
      </fieldset>
      <ConsentField error={errors.consent} defaultChecked={values.consent === "on"} />
      <SubmitFeedback state={state} />
      <SubmitRow pending={pending} label="Solicitar proposta" />
    </form>
  );
}
