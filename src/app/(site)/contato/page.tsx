import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { Notice } from "@/components/ui/notice";
import { SITE, hasAnyContactChannel } from "@/content/site";
import { ContactForm } from "@/features/leads/contact-form";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com a Life AMST sobre cursos, treinamentos para empresas, serviços de SST e LifeCast.",
  alternates: { canonical: "/contato" },
};

export default function ContactPage() {
  const { contact } = SITE;

  return (
    <>
      <PageHero
        eyebrow="Contato"
        title="Fale com a Life AMST."
        description="Dúvidas sobre treinamentos, propostas para empresas ou serviços de SST: envie sua mensagem e nossa equipe responde."
        breadcrumbs={[{ label: "Contato" }]}
      />
      <Container className="grid gap-12 py-14 md:py-20 lg:grid-cols-12 lg:gap-16">
        <div className="space-y-8 lg:col-span-4">
          <h2 className="text-xl font-semibold">Canais de atendimento</h2>
          {hasAnyContactChannel() ? (
            <ul className="space-y-5">
              {contact.email && (
                <Channel icon={<Mail className="size-4" />} label="E-mail">
                  <a href={`mailto:${contact.email}`} className="hover:text-brand">
                    {contact.email}
                  </a>
                </Channel>
              )}
              {contact.phone && (
                <Channel icon={<Phone className="size-4" />} label="Telefone">
                  <a href={`tel:${contact.phone.replace(/\D/g, "")}`} className="hover:text-brand">
                    {contact.phone}
                  </a>
                </Channel>
              )}
              {contact.whatsapp && (
                <Channel icon={<MessageCircle className="size-4" />} label="WhatsApp">
                  <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-brand">
                    Conversar pelo WhatsApp
                  </a>
                </Channel>
              )}
              {contact.address && (
                <Channel icon={<MapPin className="size-4" />} label="Endereço">
                  {contact.address}
                </Channel>
              )}
              {contact.businessHours && (
                <Channel icon={<Clock className="size-4" />} label="Horário">
                  {contact.businessHours}
                </Channel>
              )}
            </ul>
          ) : (
            <Notice tone="pending" title="Canais em publicação">
              E-mail, telefone e endereço da Life AMST serão publicados em breve.
            </Notice>
          )}
          <p className="text-sm text-pretty text-fg-subtle">
            Empresas que desejam uma proposta de treinamento podem usar o{" "}
            <a href="/empresas#proposta" className="text-fg-muted underline underline-offset-4 hover:text-fg">
              formulário corporativo
            </a>
            , com campos específicos para a necessidade da equipe.
          </p>
        </div>
        <div className="rounded-lg border border-line bg-surface p-6 sm:p-8 lg:col-span-8">
          <h2 className="sr-only">Enviar mensagem</h2>
          <ContactForm />
        </div>
      </Container>
    </>
  );
}

function Channel({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="flex gap-4">
      <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-md border border-line-strong text-brand">
        {icon}
      </span>
      <div>
        <p className="text-xs text-fg-subtle">{label}</p>
        <p className="mt-0.5 text-fg">{children}</p>
      </div>
    </li>
  );
}
