import React from 'react';

const TypographySection: React.FC = () => {
  return (
    <section className="p-12 md:p-24 bg-brand-cream">
       <h2 className="text-xs font-bold tracking-[0.2em] uppercase mb-12 border-l-2 border-brand-black pl-4">
        Typography
      </h2>

      <div className="space-y-16">
        {/* Primary Font */}
        <div>
          <span className="block text-[10px] uppercase tracking-widest text-brand-stone mb-4">Primary Typeface — Serif</span>
          <div className="font-serif text-brand-black">
             <h3 className="text-4xl md:text-6xl mb-2">Cormorant Garamond</h3>
             <p className="text-lg italic opacity-60 mb-6">Light / Regular / Italic / Bold</p>
             <p className="text-2xl md:text-3xl leading-relaxed max-w-md">
               "Luxury lies not in richness and ornateness but in the absence of vulgarity."
             </p>
             <div className="mt-6 text-sm tracking-[0.5em] opacity-40">
               ABCDEFGHIJKLMNOPQRSTUVWXYZ
             </div>
          </div>
        </div>

        <div className="w-full h-px bg-brand-black/10"></div>

        {/* Secondary Font */}
        <div>
          <span className="block text-[10px] uppercase tracking-widest text-brand-stone mb-4">Secondary Typeface — Sans</span>
          <div className="font-sans text-brand-black">
             <h3 className="text-4xl md:text-6xl mb-2 font-light">Montserrat</h3>
             <p className="text-lg opacity-60 mb-6 font-light">Light / Regular / Medium</p>
             <p className="text-base md:text-lg leading-relaxed max-w-sm font-light">
               Used for body copy, technical details, and UI elements. Clean, geometric, and highly legible at small sizes.
             </p>
             <div className="mt-6 text-sm tracking-[0.5em] opacity-40 font-medium">
               0123456789
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TypographySection;