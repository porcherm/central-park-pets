export type Offer = {
  slug: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  price: number | null;
  requiresConfirmation: boolean;
};

/** Referências comerciais para consulta, não um estoque/agenda em tempo real. */
export const offers: Offer[] = [
  {
    slug: "consulta-veterinaria",
    name: "Consulta veterinária",
    category: "Veterinária",
    description:
      "Consulte a equipe sobre atendimento veterinário, horários e condições. Esta página não realiza diagnóstico.",
    icon: "Stethoscope",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "estetica",
    name: "Estética animal",
    category: "Estética",
    description: "Consulte os procedimentos disponíveis e horários.",
    icon: "Scissors",
    price: null,
    requiresConfirmation: true,
  },
];
export const categories = [...new Set(offers.map((offer) => offer.category))];
