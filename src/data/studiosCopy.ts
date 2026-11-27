export interface SisterStudio {
  name: string;
  market: string;
  description: string;
  url: string;
  domainLabel: string;
}

export const studiosNetwork = {
  tr: {
    eyebrow: 'Stüdyo ağı',
    title: 'Galata Studio tek başına değil.',
    lead: 'Aynı ekip, aynı prensiplerle, üç farklı pazara hizmet veren kardeş stüdyolar işletiyor. Her biri kendi bölgesine odaklanıyor; ihtiyacınız kendi pazarımızın dışındaysa sizi doğru kardeşe yönlendiririz.',
    selfName: 'Galata Studio',
    selfMarket: 'Türkiye / İstanbul',
    selfDescription: 'Spa, klinik, dövme stüdyosu ve model ajansı sektörlerine odaklanan İstanbul merkezli ekibimiz — bu site.',
    sisters: [
      {
        name: 'Magdalena Studio',
        market: 'Latin Amerika / Küresel, uzaktan',
        description: 'Barranquilla, Kolombiya’da kurulmuş, dünyanın her yerinden müşteriyle uzaktan çalışan küresel bir web tasarım stüdyosu.',
        url: 'https://magdalenaco.studio',
        domainLabel: 'magdalenaco.studio',
      },
      {
        name: 'Sarha Studio',
        market: 'Körfez / Orta Doğu',
        description: 'Körfez bölgesindeki otel, perakende, gayrimenkul ve wellness markaları için web tasarım ve geliştirme yapan Dubai merkezli stüdyo.',
        url: 'https://sarha.studio',
        domainLabel: 'sarha.studio',
      },
    ] as SisterStudio[],
    note: 'Üçü de aynı ekip tarafından yürütülür; her biri kendi pazarına göre şekillenmiş ayrı bir marka olarak çalışır.',
    cta: 'Siteyi ziyaret et',
    back: 'Ana sayfaya dön',
  },
  en: {
    eyebrow: 'Studio network',
    title: 'Galata Studio doesn’t work alone.',
    lead: 'The same team, working to the same principles, runs sister studios serving three different markets. Each one stays focused on its own region — if what you need falls outside ours, we’ll point you to the right sister studio.',
    selfName: 'Galata Studio',
    selfMarket: 'Turkey / Istanbul',
    selfDescription: 'Our Istanbul-based team, focused on spas, clinics, tattoo studios and model agencies — this site.',
    sisters: [
      {
        name: 'Magdalena Studio',
        market: 'LatAm / Global, remote-first',
        description: 'A global, remote-first web design studio founded in Barranquilla, Colombia, working with clients anywhere in the world.',
        url: 'https://magdalenaco.studio',
        domainLabel: 'magdalenaco.studio',
      },
      {
        name: 'Sarha Studio',
        market: 'Gulf / Middle East',
        description: 'A Dubai-based studio designing and building sites for hospitality, retail, real estate and wellness brands across the Gulf.',
        url: 'https://sarha.studio',
        domainLabel: 'sarha.studio',
      },
    ] as SisterStudio[],
    note: 'All three are run by the same team, each operating as its own brand shaped around the market it serves.',
    cta: 'Visit site',
    back: 'Back to home',
  },
};

export type StudiosNetworkCopy = typeof studiosNetwork.tr;
