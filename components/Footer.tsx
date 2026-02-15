import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-brand-black text-brand-cream py-24 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        
        <div>
           <h2 className="font-serif text-5xl md:text-7xl mb-8 leading-tight">
             Let's Create<br /><span className="italic opacity-50">Something Timeless.</span>
           </h2>
           <a 
             href="mailto:hello@velourandvogue.com?subject=Project Inquiry"
             className="inline-block px-8 py-4 border border-brand-cream/30 hover:bg-brand-cream hover:text-brand-black transition-all duration-500 text-xs uppercase tracking-[0.2em]"
           >
             Start a Project
           </a>
        </div>

        <div className="flex flex-col justify-between md:items-end">
           <div className="flex space-x-8 mb-12 md:mb-0">
             {['Instagram', 'LinkedIn', 'Behance', 'Dribbble'].map(social => (
               <a key={social} href="#" className="text-xs uppercase tracking-widest hover:text-brand-gold transition-colors">
                 {social}
               </a>
             ))}
           </div>
           
           <div className="text-right">
             <p className="text-[10px] uppercase tracking-[0.2em] opacity-40 mb-2">
               © 2024 Velour & Vogue
             </p>
             <p className="text-[10px] uppercase tracking-[0.2em] opacity-40">
               Designed by Gemini
             </p>
           </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;