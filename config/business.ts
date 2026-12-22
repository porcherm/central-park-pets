/** Configuração comercial centralizada. Revise docs/PENDING_ITEMS.md antes de publicar. */
export const domain = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(
  /\/$/,
  "",
);
export const demo =
  process.env.NEXT_PUBLIC_DEMO !== "false" || !domain?.startsWith("https://");
export const business = {
  name: "Central Park Pets",
  brand: "Central Park Pets",
  label: "Veterinária e estética animal",
  theme: "central",
  headline: "Cuidar é estar por perto.",
  subtitle:
    "Conheça as áreas de atendimento veterinário e estética animal na região do Central Park.",
  cta: "Consultar telefone (a confirmar)",
  listing: "Serviços",
  route: "servicos",
  phone: "(51) 99975-4559 (a confirmar)",
  number: "5551999754559",
  whatsapp: false,
  address: "Av. Obedy Cândido Vieira, 372, loja 04",
  district: "Central Park",
  social: "",
  socialLabel: "Instagram",
  intro:
    "O perfil comercial indica atendimento veterinário e estética animal. O endereço consta em registro empresarial relacionado; confirme os dados e modalidades antes da visita.",
  photo: "Veterinário examinando um cão, cena conceitual.",
  steps: [
    [
      "Escolha a opção",
      "Confira as áreas de atendimento e o que deseja consultar.",
    ],
    [
      "Fale com a equipe",
      "Confirme valores, disponibilidade e informações da sua visita.",
    ],
    [
      "Combine sua visita",
      "O atendimento depende da confirmação do estabelecimento.",
    ],
  ],
  features: [
    ["Consulta", "Fale com a equipe sobre a necessidade do pet."],
    ["Estética", "Consulte cuidados e horários."],
    ["Localização", "Confirme dados de atendimento previamente."],
  ],
  faqs: [
    [
      "Como consultar valores?",
      "Entre em contato com o estabelecimento para obter os valores atualizados.",
    ],
    [
      "Posso reservar pelo site?",
      "Não. O horário é combinado diretamente com o estabelecimento.",
    ],
    [
      "Onde fica?",
      "Confira as informações na página de contato e confirme antes de sair.",
    ],
  ],
  mark: "CP",
  phoneNumber: "5551999754559",
  addressConfirmed: true,
};
export const mapUrl = business.addressConfirmed
  ? "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      business.name + ", " + business.address + ", Cachoeirinha, RS, Brasil",
    )
  : null;
export const links: [string, string][] = [
  ["/", "Início"],
  ["/" + business.route, business.listing],
  ["/sobre", "Sobre"],
  ["/contato", "Contato"],
];
