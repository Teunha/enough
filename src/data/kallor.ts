// Alla källor sajten använder. Varje siffra på sajten pekar på en källa här via dess id.
// niva: 1 = officiell statistik, 2 = oberoende expertorgan, 3 = ideell granskning, 4 = företagets egna uppgifter

export type Niva = 1 | 2 | 3 | 4;

export const nivaNamn: Record<Niva, string> = {
  1: 'Officiell statistik',
  2: 'Oberoende expertorgan',
  3: 'Ideell granskning',
  4: 'Företagets egna uppgifter',
};

export interface Kalla {
  id: string;
  namn: string;      // kort namn som visas i etiketten
  titel: string;     // full titel i källistan
  url: string;
  niva: Niva;
  hamtad: string;    // datum då uppgiften hämtades
}

export const kallor: Kalla[] = [
  {
    id: 'nv-klimatmal',
    namn: 'Naturvårdsverket',
    titel: 'Sveriges klimatmål och klimatpolitiska ramverk',
    url: 'https://www.naturvardsverket.se/amnesomraden/klimatomstallningen/sveriges-klimatarbete/sveriges-klimatmal-och-klimatpolitiska-ramverk/',
    niva: 1,
    hamtad: '2026-11-30',
  },
  {
    id: 'nv-utslapp',
    namn: 'Naturvårdsverket',
    titel: 'Sveriges utsläpp och upptag av växthusgaser',
    url: 'https://www.naturvardsverket.se/data-och-statistik/klimat/sveriges-utslapp-och-upptag-av-vaxthusgaser/',
    niva: 1,
    hamtad: '2026-11-30',
  },
  {
    id: 'nv-transporter',
    namn: 'Naturvårdsverket',
    titel: 'Inrikes transporter, utsläpp av växthusgaser',
    url: 'https://www.naturvardsverket.se/Sa-mar-miljon/Statistik-A-O/Vaxthusgaser-utslapp-fran-inrikes-transporter/',
    niva: 1,
    hamtad: '2026-11-30',
  },
  {
    id: 'nv-press-2026',
    namn: 'Naturvårdsverket',
    titel: 'Sveriges klimatutsläpp minskade 2025 men avstånden till klimatmålen ökar (juni 2026)',
    url: 'https://www.naturvardsverket.se/om-oss/aktuellt/nyheter-och-pressmeddelanden/2026/juni/sveriges-klimatutslapp-minskade-2025-men-avstanden-till-klimatmalen-okar/',
    niva: 1,
    hamtad: '2026-11-30',
  },
  {
    id: 'nv-underlag-2026',
    namn: 'Naturvårdsverket',
    titel: 'Underlag till regeringens klimatredovisning 2026',
    url: 'https://www.naturvardsverket.se/om-oss/regeringsuppdrag/slutredovisade-regeringsuppdrag/naturvardsverkets-underlag-till-regeringens-klimatredovisning/',
    niva: 1,
    hamtad: '2026-11-30',
  },
  {
    id: 'kpr-2026',
    namn: 'Klimatpolitiska rådet',
    titel: 'Klimatpolitiska rådets rapport 2026',
    url: 'https://www.klimatpolitiskaradet.se/wp-content/uploads/2026/03/klimatpolitiskaradetsrapport2026.pdf',
    niva: 2,
    hamtad: '2026-11-30',
  },
  {
    id: 'sou-2025-107',
    namn: 'SOU 2025:107',
    titel: 'Sveriges nationella klimatmål – uppdaterat etappmål till 2030',
    url: 'https://regeringen.se/rattsliga-dokument/statens-offentliga-utredningar/2025/10/sou-2025107/',
    niva: 1,
    hamtad: '2026-11-30',
  },
  {
    id: 'nv-konsumtion',
    namn: 'Naturvårdsverket',
    titel: 'Konsumtionsbaserade växthusgasutsläpp i Sverige och andra länder (data från SCB)',
    url: 'https://www.naturvardsverket.se/data-och-statistik/konsumtion/vaxthusgaser-konsumtionsbaserade-utslapp-i-sverige-och-andra-lander/',
    niva: 1,
    hamtad: '2026-11-30',
  },
  {
    id: 'nv-konsumtion-person',
    namn: 'Naturvårdsverket',
    titel: 'Konsumtionsbaserade växthusgasutsläpp per person och år',
    url: 'https://www.naturvardsverket.se/data-och-statistik/konsumtion/vaxthusgaser-konsumtionsbaserade-utslapp-per-person/',
    niva: 1,
    hamtad: '2026-11-30',
  },
  {
    id: 'nv-textil',
    namn: 'Naturvårdsverket',
    titel: 'Textilkonsumtion och dess påverkan',
    url: 'https://www.naturvardsverket.se/hallbara-textilier/',
    niva: 1,
    hamtad: '2026-11-30',
  },
  {
    id: 'scb-befolkning',
    namn: 'SCB',
    titel: 'Sveriges befolkning (folkmängd 2025: 10 605 529)',
    url: 'https://www.scb.se/hitta-statistik/sverige-i-siffror/manniskorna-i-sverige/sveriges-befolkning/',
    niva: 1,
    hamtad: '2026-11-30',
  },
  {
    id: 'chalmers-flyg',
    namn: 'Chalmers',
    titel: 'Klimatpåverkan från svenska befolkningens flygresor 1990–2017 (på uppdrag av Naturvårdsverket)',
    url: 'https://research.chalmers.se/publication/506796',
    niva: 2,
    hamtad: '2026-11-30',
  },
  {
    id: 'gcp-2026',
    namn: 'Global Carbon Project',
    titel: 'Global Carbon Budget 2026 (via Carbon Brief)',
    url: 'https://www.carbonbrief.org/analysis-fossil-fuel-co2-emissions-set-to-dip-in-2026-as-iran-conflict-hits-oil-use',
    niva: 2,
    hamtad: '2026-11-30',
  },
];

export const kalla = (id: string): Kalla => {
  const k = kallor.find((x) => x.id === id);
  if (!k) throw new Error(`Okänd källa: ${id}`);
  return k;
};
