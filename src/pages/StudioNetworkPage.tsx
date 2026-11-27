import React from 'react';
import { Nav } from '../components/Nav';
import { Footer } from '../components/Footer';
import { useLanguage } from '../contexts/LanguageContext';
import { studiosNetwork } from '../data/studiosCopy';
import { ArrowIcon } from '../components/icons/ArrowIcon';

export function StudioNetworkPage() {
  const { lang } = useLanguage();
  const c = studiosNetwork[lang];

  return (
    <div className="min-h-screen w-full bg-ink text-cream">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <Nav onAddagioPage />
      <main id="main">
        <section className="border-b border-line pb-20 pt-28 md:pb-28 md:pt-36">
          <div className="shell max-w-2xl">
            <a href="/#top" className="focus-ring inline-flex items-center gap-2 text-sm text-mist transition-colors duration-150 ease-out hover:text-cream">
              <ArrowIcon direction="right" className="h-3.5 w-3.5 rotate-180" />
              {c.back}
            </a>

            <p className="mt-10 flex items-center gap-3 text-sm text-mist">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              {c.eyebrow}
            </p>
            <h1 className="mt-6 text-[clamp(2rem,5vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em] text-cream">
              {c.title}
            </h1>
            <p className="mt-7 text-lg leading-relaxed text-mist md:text-xl">{c.lead}</p>
          </div>
        </section>

        <section className="border-b border-line py-20 md:py-28">
          <div className="shell">
            <div className="grid gap-6 md:grid-cols-3">
              {/* Galata Studio itself, shown as the first card in the network */}
              <div className="flex flex-col rounded-2xl border border-gold/40 bg-panel p-7">
                <span className="w-fit rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-medium text-gold-soft">
                  {c.selfMarket}
                </span>
                <h2 className="mt-5 text-2xl font-medium tracking-tight text-cream">{c.selfName}</h2>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-mist">{c.selfDescription}</p>
                <span className="mt-6 text-sm text-mist">galata.studio</span>
              </div>

              {c.sisters.map((studio) => (
                <a
                  key={studio.name}
                  href={studio.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring group flex flex-col rounded-2xl border border-line bg-panel p-7 transition-colors duration-150 ease-out hover:border-gold/40"
                >
                  <span className="w-fit rounded-full border border-line px-3 py-1 text-xs font-medium text-mist transition-colors duration-150 ease-out group-hover:border-gold/40 group-hover:text-gold-soft">
                    {studio.market}
                  </span>
                  <h2 className="mt-5 text-2xl font-medium tracking-tight text-cream">{studio.name}</h2>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-mist">{studio.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm text-cream/90 transition-colors duration-150 ease-out group-hover:text-gold-soft">
                    {studio.domainLabel}
                    <ArrowIcon direction="up-right" className="h-3.5 w-3.5" />
                  </span>
                </a>
              ))}
            </div>

            <p className="mt-10 max-w-2xl text-sm leading-relaxed text-mist">{c.note}</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
