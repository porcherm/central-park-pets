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
