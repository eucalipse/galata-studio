import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { AddagioLogo } from './AddagioLogo';
import { ArrowIcon } from '../icons/ArrowIcon';

const copy = {
  en: {
    eyebrow: 'Official partnership',
    title: 'Addagio Regional Partner',
    body: 'Galata Studio is Addagio’s regional partner for Turkey. See the program and the other studios in the network.',
    cta: 'View Addagio Regional Partners',
  },
  tr: {
    eyebrow: 'Resmi iş birliği',
    title: 'Addagio Bölge Ortağı',
    body: 'Galata Studio, Addagio’nun Türkiye bölge ortağıdır. Programı ve ağdaki diğer stüdyoları görün.',
    cta: 'Addagio Bölge Ortaklarını Gör',
  },
};

export function AddagioPartnerCard() {
  const { lang } = useLanguage();
  const c = copy[lang];

  return (
    <a
      href="https://addagio.io/partners"
      target="_blank"
      rel="noopener noreferrer"
      className="group mt-12 flex flex-col items-start gap-5 rounded-2xl border border-line bg-panel p-7 transition-colors duration-150 ease-out hover:border-gold/40 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink text-gold">
          <AddagioLogo className="h-6 w-6" />
        </span>
        <div>
          <p className="text-xs uppercase tracking-[0.12em] text-gold/80">{c.eyebrow}</p>
          <h3 className="mt-1 text-lg font-medium tracking-tight text-cream">{c.title}</h3>
          <p className="mt-1.5 max-w-md text-sm leading-relaxed text-mist">{c.body}</p>
        </div>
      </div>
      <span className="focus-ring flex shrink-0 items-center gap-2 self-start text-sm text-cream/80 transition-colors duration-150 ease-out group-hover:text-gold-soft sm:self-center">
        {c.cta}
        <ArrowIcon direction="up-right" className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}
