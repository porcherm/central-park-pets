import { business } from "../config/business";
import { seo } from "../lib/seo";
import {
  HeroCopy,
  Photo,
  Heading,
  Features,
  OfferGrid,
  FAQ,
  ContactPanel,
} from "../components/Common";
import Link from "next/link";

export const metadata = seo(
  "/",
  business.label + " em Cachoeirinha",
  business.subtitle,
);

export default function Home() {
  return (
    <>
      <section className="hero central-hero">
        <div className="wrap hero-inner">
          <Photo />
          <HeroCopy eyebrow="Central Park · Cachoeirinha" />
        </div>
      </section>
      <Features title="Como podemos orientar a visita?" />
      <OfferGrid title="Áreas de atendimento" />
      <section className="section central-care-path">
        <div className="wrap split-story">
          <div>
            <p className="eyebrow">Cuidado por perto</p>
            <h2>Comece pela necessidade do seu pet.</h2>
            <p>
              Escolha a área que deseja consultar e converse com a equipe para
              confirmar modalidade, valores e disponibilidade do atendimento.
            </p>
          </div>
          <div className="info-stack">
            <div><h3>Orientar</h3><p>Entenda qual área de atendimento consultar.</p></div>
            <div><h3>Conversar</h3><p>Leve as informações do seu pet para a equipe.</p></div>
            <div><h3>Combinar</h3><p>Confirme os detalhes da visita antes de sair.</p></div>
          </div>
        </div>
      </section>
      <section className="section central-note">
        <div className="wrap">
          <Heading
            title="Converse com a equipe"
            description="Esta página apresenta áreas de atendimento; não substitui avaliação veterinária, não oferece diagnóstico e não realiza agendamento automático."
          />
          <Link href="/contato" className="btn">
            Consultar atendimento
          </Link>
        </div>
      </section>
      <FAQ />
      <ContactPanel />
    </>
  );
}
