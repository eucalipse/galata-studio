import React, { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import type { Project } from '../../types/content';
import { ArrowIcon } from '../icons/ArrowIcon';
import { SitePreview } from './SitePreview';

export function ProjectCard({ project }: { project: Project }) {
  const { t, lang } = useLanguage();
  const detailHref = `/work/${project.id}`;
  const [imgError, setImgError] = useState(false);
  return (
    <article className="group flex w-full flex-col">
      <a
        href={detailHref}
        tabIndex={-1}
        aria-hidden="true"
        className="block overflow-hidden rounded-xl border border-line transition-colors duration-200 ease-out group-hover:border-gold/40"
      >
        <div className="aspect-[4/3] w-full overflow-hidden transition-transform duration-300 ease-out group-hover:scale-[1.02]">
          {imgError ? (
            <SitePreview project={project} />
          ) : (
            <img
              src={`/work/${project.id}.jpg`}
              alt=""
              className="h-full w-full object-cover object-top"
              loading="lazy"
              onError={() => setImgError(true)}
            />
          )}
        </div>
      </a>

      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="text-lg font-medium tracking-tight text-cream">{project.name}</h3>
        <span className="shrink-0 text-xs text-mist">{project.city}</span>
      </div>
      <p className="mt-1 text-xs uppercase tracking-[0.12em] text-gold/80">{t.portfolio.categories[project.category]}</p>
      <p className="mt-3 line-clamp-2 text-[15px] leading-relaxed text-mist">{project.description[lang]}</p>

      <div className="mt-auto flex items-center gap-4 pt-5">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring inline-flex w-fit items-center gap-2 rounded text-sm text-cream/80 transition-colors duration-150 ease-out hover:text-gold-soft"
        >
          {t.portfolio.visit}
          <span className="sr-only"> — {project.name}</span>
          <ArrowIcon direction="up-right" className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
        <a
          href={detailHref}
          className="focus-ring inline-flex w-fit items-center gap-2 rounded text-sm text-mist transition-colors duration-150 ease-out hover:text-cream"
        >
          {t.portfolio.caseStudy}
        </a>
      </div>
    </article>
  );
}
