import React from 'react';
import { ColorSwatch } from '../types';

const swatches: ColorSwatch[] = [
  { name: 'Midnight Velvet', hex: '#0a0a0a', textColor: '#ffffff' },
  { name: 'Obsidian', hex: '#1c1c1c', textColor: '#ffffff' },
  { name: 'Raw Silk', hex: '#f5f5f0', textColor: '#0a0a0a' },
  { name: 'Antique Gold', hex: '#d4af37', pantone: '871 C', textColor: '#ffffff' },
  { name: 'Stone', hex: '#a8a29e', textColor: '#0a0a0a' },
];

const ColorPalette: React.FC = () => {
  return (
    <section className="p-12 md:p-24 bg-brand-cream border-r border-brand-black/10">
      <h2 className="text-xs font-bold tracking-[0.2em] uppercase mb-12 border-l-2 border-brand-black pl-4">
        Color System
      </h2>
      
      <div className="space-y-0">
        {swatches.map((color) => (
          <div key={color.hex} className="group flex items-center justify-between py-6 border-b border-brand-black/10 hover:bg-white/50 transition-colors cursor-crosshair -mx-4 px-4">
            <div className="flex items-center space-x-6">
               <div 
                 className="w-12 h-12 rounded-full shadow-inner ring-1 ring-black/5 group-hover:scale-110 transition-transform duration-300"
                 style={{ backgroundColor: color.hex }}
               ></div>
               <div>
                 <h4 className="font-serif text-xl italic text-brand-black">{color.name}</h4>
                 <p className="text-[10px] tracking-widest text-brand-stone uppercase mt-1">
                   {color.pantone ? `PANTONE ${color.pantone}` : 'Solid Color'}
                 </p>
               </div>
            </div>
            <span className="font-mono text-xs text-brand-stone group-hover:text-brand-black transition-colors">
              {color.hex}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ColorPalette;