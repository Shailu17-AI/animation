import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { GalleryItem } from '../types';
import { Eye, Heart, Share2, ArrowRight, Sparkles, Camera } from 'lucide-react';

const galleryItems: GalleryItem[] = [
  { id: '1', src: 'https://picsum.photos/800/1000?grayscale', alt: 'Model in coat', category: 'Campaign', widthClass: 'md:col-span-1' },
  { id: '2', src: 'https://picsum.photos/900/600?grayscale&blur=1', alt: 'Fabric texture', category: 'Texture', widthClass: 'md:col-span-1' },
  { id: '3', src: 'https://picsum.photos/600/800?grayscale', alt: 'Logo on tag', category: 'Merch', widthClass: 'md:col-span-1' },
  { id: '4', src: 'https://picsum.photos/1200/800?grayscale', alt: 'Store interior', category: 'Environment', widthClass: 'md:col-span-2' },
  { id: '5', src: 'https://picsum.photos/600/600?grayscale', alt: 'Packaging detail', category: 'Packaging', widthClass: 'md:col-span-1' },
];

const BrandGallery: React.FC = () => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();
  
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const scaleProgress = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.05, 1]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8,
      rotateY: -15,
    },
    visible: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 15,
        duration: 0.8,
      },
    },
  };

  const floatingVariants = {
    float: {
      y: [-10, 10, -10],
      rotate: [-2, 2, -2],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <motion.section 
      id="collection" 
      className="py-20 px-4 md:px-8 bg-brand-black text-brand-cream relative overflow-hidden"
      style={{ perspective: '1000px' }}
    >
      {/* Animated Background Elements */}
      <motion.div
        className="absolute inset-0 opacity-10"
        animate={{
          background: [
            "radial-gradient(circle at 25% 25%, rgba(212, 165, 116, 0.2) 0%, transparent 50%)",
            "radial-gradient(circle at 75% 75%, rgba(232, 180, 184, 0.2) 0%, transparent 50%)",
            "radial-gradient(circle at 50% 50%, rgba(168, 181, 160, 0.2) 0%, transparent 50%)",
          ],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating Particles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-1 h-1 bg-brand-gold rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [-100, 100],
            x: [-50, 50],
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 10 + Math.random() * 10,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "linear",
          }}
        />
      ))}

      {/* Section Header with 3D Effects */}
      <motion.div 
        className="max-w-7xl mx-auto mb-16 flex justify-between items-end border-b border-brand-cream/10 pb-6 relative z-10"
        style={{ y: parallaxY, scale: scaleProgress }}
      >
        <motion.div
          variants={floatingVariants}
          animate="float"
        >
          <h2 className="font-serif text-4xl italic flex items-center space-x-3">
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
              <Camera className="w-8 h-8 text-brand-gold" />
            </motion.div>
            <span>Visual Narrative</span>
          </h2>
        </motion.div>
        
        <motion.span 
          className="text-xs tracking-widest opacity-50 flex items-center space-x-2"
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Sparkles className="w-3 h-3" />
          <span>FIG. 001 — 005</span>
          <Sparkles className="w-3 h-3" />
        </motion.span>
      </motion.div>

      {/* 3D Gallery Grid */}
      <motion.div 
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 auto-rows-[300px] md:auto-rows-[400px] relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {galleryItems.map((item, index) => (
          <motion.div
            key={item.id}
            className={`relative group overflow-hidden ${item.widthClass} ${index === 0 ? 'md:row-span-2' : ''}`}
            variants={itemVariants}
            style={{
              transformStyle: 'preserve-3d',
              transform: hoveredItem === item.id ? 'rotateY(5deg) rotateX(-5deg)' : 'rotateY(0deg) rotateX(0deg)',
            }}
            whileHover={{
              scale: 1.02,
              rotateY: 5,
              rotateX: -5,
              z: 50,
            }}
            onHoverStart={() => setHoveredItem(item.id)}
            onHoverEnd={() => setHoveredItem(null)}
            onClick={() => setSelectedItem(selectedItem === item.id ? null : item.id)}
          >
            {/* Image with Advanced Hover Effects */}
            <motion.div
              className="relative w-full h-full"
              whileHover={{
                scale: 1.1,
              }}
              transition={{
                duration: 0.7,
                ease: "easeInOut",
              }}
            >
              <img 
                src={item.src} 
                alt={item.alt} 
                className="w-full h-full object-cover"
                style={{
                  filter: hoveredItem === item.id ? 'brightness(1.1) contrast(1.1)' : 'brightness(0.8)',
                }}
              />
              
              {/* Animated Overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
                initial={{ opacity: 0.3 }}
                animate={{
                  opacity: hoveredItem === item.id ? 0.1 : 0.3,
                }}
                transition={{ duration: 0.5 }}
              />

              {/* Shimmer Effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                initial={{ x: '-100%' }}
                animate={{
                  x: hoveredItem === item.id ? '100%' : '-100%',
                }}
                transition={{
                  duration: 0.8,
                  ease: "easeInOut",
                }}
                style={{
                  transform: 'skewX(-20deg)',
                }}
              />
            </motion.div>

            {/* Interactive Elements */}
            <AnimatePresence>
              {hoveredItem === item.id && (
                <motion.div
                  className="absolute inset-0 flex flex-col justify-between p-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Top Actions */}
                  <div className="flex justify-between items-start">
                    <motion.div
                      className="flex space-x-2"
                      initial={{ y: -20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      <motion.button
                        className="p-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20"
                        whileHover={{ scale: 1.1, rotate: 15 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Eye className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        className="p-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20"
                        whileHover={{ scale: 1.1, rotate: -15 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Heart className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        className="p-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20"
                        whileHover={{ scale: 1.1, rotate: 15 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Share2 className="w-4 h-4" />
                      </motion.button>
                    </motion.div>
                  </div>

                  {/* Bottom Info */}
                  <motion.div
                    className="space-y-3"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    <motion.div
                      className="inline-flex items-center space-x-2 bg-brand-gold/20 backdrop-blur-md px-3 py-1 border border-brand-gold/30"
                      whileHover={{ scale: 1.05 }}
                    >
                      <Sparkles className="w-3 h-3 text-brand-gold" />
                      <span className="text-[10px] uppercase tracking-[0.3em] text-brand-gold">
                        {item.category}
                      </span>
                    </motion.div>
                    
                    <motion.div
                      className="flex items-center space-x-2 text-sm opacity-80"
                      whileHover={{ x: 5 }}
                    >
                      <span>{item.alt}</span>
                      <ArrowRight className="w-3 h-3" />
                    </motion.div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 3D Border Glow */}
            <motion.div
              className="absolute inset-0 border-2 border-transparent"
              animate={{
                borderColor: hoveredItem === item.id ? 'rgba(212, 165, 116, 0.5)' : 'transparent',
                boxShadow: hoveredItem === item.id 
                  ? '0 0 30px rgba(212, 165, 116, 0.3), inset 0 0 30px rgba(212, 165, 116, 0.1)' 
                  : 'none',
              }}
              transition={{ duration: 0.5 }}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Floating Camera Icon */}
      <motion.div
        className="absolute bottom-10 right-10"
        animate={floatingVariants}
        variants="float"
      >
        <motion.div
          className="p-3 bg-brand-gold/20 backdrop-blur-md rounded-full border border-brand-gold/30"
          whileHover={{ scale: 1.1, rotate: 180 }}
          whileTap={{ scale: 0.9 }}
        >
          <Camera className="w-6 h-6 text-brand-gold" />
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default BrandGallery;