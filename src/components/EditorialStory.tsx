import React from 'react';
import { EDITORIAL_STORY } from '@/data/mockStore';

export default function EditorialStory() {
  return (
    <section id="editorial" className="py-20 md:py-32">
      <div className="atelier-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          {/* Editorial Image */}
          <div className="relative overflow-hidden">
            <img
              src={EDITORIAL_STORY.image}
              alt={EDITORIAL_STORY.title}
              className="w-full aspect-[4/5] md:aspect-[3/4] object-cover object-center"
            />
            <div className="absolute -bottom-px left-0 w-full h-px bg-border-light" />
          </div>

          {/* Editorial Text Content */}
          <div className="flex flex-col justify-center gap-6 lg:pr-12">
            <span className="text-[11px] uppercase tracking-[0.25em] text-accent font-medium">
              House Editorial
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-light tracking-tight text-text-primary leading-tight">
              {EDITORIAL_STORY.title}
            </h2>
            <p className="text-base md:text-lg text-text-secondary font-light leading-relaxed">
              {EDITORIAL_STORY.subtitle}
            </p>
            <blockquote className="relative border-l-2 border-accent pl-6 py-1">
              <p className="font-serif italic text-lg md:text-xl text-text-primary leading-relaxed">
                “{EDITORIAL_STORY.quote}”
              </p>
            </blockquote>
            <div className="mt-4">
              <a href="#collections" className="atelier-btn-primary w-auto inline-flex">
                Read the Story
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
