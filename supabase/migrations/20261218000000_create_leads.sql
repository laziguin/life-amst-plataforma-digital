-- Life AMST — solicitações recebidas pelos formulários públicos (contato e proposta corporativa).
-- Aplicar com: supabase db push  (ou pelo SQL Editor do projeto). Não destrutiva.

create extension if not exists pgcrypto;

create table if not exists public.leads (
  id              uuid primary key default gen_random_uuid(),
  kind            text not null check (kind in ('contact', 'proposal')),
  status          text not null default 'new' check (status in ('new', 'in_progress', 'answered', 'archived')),
  name            text not null check (char_length(name) between 3 and 120),
  email           text not null check (char_length(email) <= 160),
  phone           text check (char_length(phone) <= 25),
  company         text check (char_length(company) <= 120),
  subject         text check (char_length(subject) <= 60),
  message         text not null check (char_length(message) between 10 and 3000),
  details         jsonb not null default '{}'::jsonb,
  -- LGPD: registro do consentimento (quando e qual versão do texto foi aceita)
  consent_at      timestamptz not null,
  consent_version text not null,
  source_path     text,
  created_at      timestamptz not null default now()
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx on public.leads (status) where status <> 'archived';

-- RLS habilitado e SEM políticas para anon/authenticated:
-- ninguém lê ou grava pelo navegador. Apenas o servidor (service role) grava.
-- Políticas de leitura para a futura área administrativa serão criadas junto com os papéis (roles) de admin.
alter table public.leads enable row level security;

revoke all on table public.leads from anon, authenticated;

comment on table public.leads is 'Solicitações dos formulários públicos. Dados pessoais: acesso restrito, ver política de retenção (LGPD).';
