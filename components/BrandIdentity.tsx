import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrandConcept } from '../types';
import { generateBrandConcept } from '../services/geminiService';
import ScrollReveal from './ui/ScrollReveal';
import { Sparkles, RefreshCw, PenTool } from 'lucide-react';

const BrandIdentity: React.FC = () => {
  const [concept, setConcept] = useState<BrandConcept>({
    heading: "The Essence of Minimalism",
    body: "Velour & Vogue captures the raw beauty of essentialism. Stripping away the unnecessary to reveal the profound. A visual language spoken in silence, textures, and the perfect fall of fabric against light.",
    keywords: ["Essential", "Raw", "Profound"]
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [tone, setTone] = useState("Mysterious & Elegant");

  const handleRegenerate = async () => {
    setIsGenerating(true);
    const newConcept = await generateBrandConcept(tone);
    setConcept(newConcept);
    setIsGenerating(false);
  };

  return (
    <section id="identity" className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative">
      {/* Floating Background Elements */}
      <motion.div
        className="absolute top-20 right-10 w-32 h-32 rounded-full bg-brand-gold/10 blur-2xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 20, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="absolute bottom-20 left-10 w-40 h-40 rounded-full bg-brand-rose/10 blur-2xl"
        animate={{
          scale: [1.2, 1, 1.2],
          x: [0, -20, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start relative z-10">
        <ScrollReveal direction="left" delay={0} className="lg:col-span-4">
          <motion.div className="space-y-8">
            <motion.h2 
              className="text-xs font-bold tracking-[0.2em] uppercase mb-8 border-l-2 border-brand-black pl-4 flex items-center space-x-3"
              whileHover={{ x: 5 }}
            >
              <motion.div
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <PenTool className="w-4 h-4 text-brand-gold" />
              </motion.div>
              <span>Brand Concept</span>
            </motion.h2>
            
            <motion.div className="space-y-6">
              <motion.label 
                className="block text-xs uppercase tracking-widest text-brand-stone flex items-center space-x-2"
                whileHover={{ x: 3 }}
              >
                <Sparkles className="w-3 h-3" />
                <span>Tone of Voice</span>
              </motion.label>
              
              <motion.select 
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full bg-transparent border-b border-brand-black/20 py-2 focus:outline-none focus:border-brand-black font-serif text-lg italic transition-all duration-300"
                disabled={isGenerating}
                whileFocus={{ scale: 1.02 }}
              >
                <option value="Mysterious & Elegant">Mysterious & Elegant</option>
                <option value="Bold & Disruptive">Bold & Disruptive</option>
                <option value="Soft & Ethereal">Soft & Ethereal</option>
                <option value="Classic & Heritage">Classic & Heritage</option>
              </motion.select>
              
              <motion.button 
                onClick={handleRegenerate}
                disabled={isGenerating}
                className="mt-4 px-6 py-3 bg-brand-black text-brand-cream text-xs uppercase tracking-widest hover:bg-brand-charcoal transition-all disabled:opacity-50 flex items-center space-x-2 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  animate={isGenerating ? { rotate: 360 } : { rotate: 0 }}
                  transition={{
                    duration: 1,
                    repeat: isGenerating ? Infinity : 0,
                    ease: "linear",
                  }}
                >
                  <RefreshCw className="w-4 h-4" />
                </motion.div>
                <span>{isGenerating ? 'Curating...' : 'Reimagine Identity'}</span>
              </motion.button>
            </motion.div>
          </motion.div>
        </ScrollReveal>

        <ScrollReveal direction="right" delay={200} className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={concept.heading}
              className={`transition-opacity duration-700 ${isGenerating ? 'opacity-40' : 'opacity-100'}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <motion.h3 
                className="font-serif text-5xl md:text-7xl mb-10 leading-none relative"
                whileHover={{ scale: 1.02 }}
              >
                {concept.heading}
                <motion.div
                  className="absolute -bottom-4 left-0 right-0 h-1 bg-gradient-to-r from-brand-gold via-brand-rose to-brand-gold"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.5, duration: 1 }}
                  style={{ originX: 0.5 }}
                />
              </motion.h3>
              
              <div className="columns-1 md:columns-2 gap-12">
                <motion.p 
                  className="text-lg leading-relaxed text-brand-charcoal mb-6 font-light"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                >
                  {concept.body}
                </motion.p>
                
                <motion.div 
                  className="flex flex-col space-y-4 pt-2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                >
                  {concept.keywords.map((kw, idx) => (
                    <motion.div 
                      key={idx} 
                      className="flex items-center space-x-4 group"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 + idx * 0.1, duration: 0.5 }}
                      whileHover={{ x: 10 }}
                    >
                      <motion.span 
                        className="h-px bg-brand-black/20"
                        initial={{ width: 32 }}
                        whileHover={{ width: 64 }}
                        transition={{ duration: 0.3 }}
                      />
                      <motion.span 
                        className="text-sm uppercase tracking-[0.2em]"
                        whileHover={{ scale: 1.1, color: '#D4A574' }}
                        transition={{ duration: 0.2 }}
                      >
                        {kw}
                      </motion.span>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default BrandIdentity;