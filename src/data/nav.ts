// Sajtkartan för fas 1. Ändra här så uppdateras menyn och sidfoten överallt.
export const sektioner = [
  {
    namn: 'Var står vi?',
    href: '/var-star-vi/',
    sidor: [
      { namn: 'Sveriges klimatmål', href: '/var-star-vi/sveriges-klimatmal/', klar: true },
      { namn: 'EU:s klimatmål', href: '/var-star-vi/', klar: false },
      { namn: 'Världen och Parisavtalet', href: '/var-star-vi/', klar: false },
    ],
  },
  {
    namn: 'Vem gör vad?',
    href: '/vem-gor-vad/',
    sidor: [
      { namn: 'Regeringen', href: '/vem-gor-vad/', klar: false },
      { namn: 'Partierna', href: '/vem-gor-vad/', klar: false },
      { namn: 'Bankerna', href: '/vem-gor-vad/', klar: false },
    ],
  },
  {
    namn: 'Vad kan jag göra?',
    href: '/vad-kan-jag-gora/',
    sidor: [
      { namn: 'Din konsumtion', href: '/vad-kan-jag-gora/', klar: false },
      { namn: 'Innan du köper', href: '/vad-kan-jag-gora/', klar: false },
    ],
  },
  {
    namn: 'Varför handlar vi mer än vi behöver?',
    href: '/varfor-handlar-vi/',
    sidor: [],
  },
  { namn: 'Gaia', href: '/gaia/', sidor: [] },
  {
    namn: 'Om Enough',
    href: '/om/varfor-vi-finns/',
    sidor: [
      { namn: 'Varför vi finns', href: '/om/varfor-vi-finns/', klar: true },
      { namn: 'Metod', href: '/om/metod/', klar: true },
      { namn: 'Källor', href: '/om/kallor/', klar: true },
    ],
  },
];

// Huvudmenyn visar de tre ingångarna + Om.
export const huvudmeny = [
  { namn: 'Var står vi?', href: '/var-star-vi/' },
  { namn: 'Vem gör vad?', href: '/vem-gor-vad/' },
  { namn: 'Vad kan jag göra?', href: '/vad-kan-jag-gora/' },
  { namn: 'Om Enough', href: '/om/varfor-vi-finns/' },
];
