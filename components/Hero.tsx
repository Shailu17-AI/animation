import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Star, Zap, Heart } from 'lucide-react';

const Hero: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const generateParticles = () => {
      const newParticles = Array.from({ length: 20 }, (_, i) => ({
        id: Date.now() + i,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
      }));
      setParticles(newParticles);
    };

    window.addEventListener('mousemove', handleMouseMove);
    generateParticles();
    const interval = setInterval(generateParticles, 8000);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(interval);
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0, scale: 0.8 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
        duration: 0.8,
      },
    },
  };

  const floatingVariants = {
    float: {
      y: [-20, 20, -20],
      rotate: [-5, 5, -5],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const glowVariants = {
    glow: {
      boxShadow: [
        "0 0 20px rgba(212, 165, 116, 0.3)",
        "0 0 40px rgba(212, 165, 116, 0.6)",
        "0 0 60px rgba(212, 165, 116, 0.3)",
      ],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-brand-cream pt-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Morphing Blobs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-gold rounded-full mix-blend-multiply filter blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
            borderRadius: ["60% 40% 30% 70% / 60% 30% 70% 40%", "30% 60% 70% 40% / 50% 60% 30% 60%", "60% 40% 30% 70% / 60% 30% 70% 40%"],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        <motion.div
          className="absolute top-1/3 right-1/4 w-96 h-96 bg-brand-rose rounded-full mix-blend-multiply filter blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -50, 0],
            y: [0, 30, 0],
            borderRadius: ["30% 60% 70% 40% / 50% 60% 30% 60%", "60% 40% 30% 70% / 60% 30% 70% 40%", "30% 60% 70% 40% / 50% 60% 30% 60%"],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />

        <motion.div
          className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-brand-sage rounded-full mix-blend-multiply filter blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [30, -30, 30],
            y: [20, -20, 20],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4,
          }}
        />
      </div>

      {/* Floating Particles */}
      <AnimatePresence>
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute z-10"
            initial={{ y: "100vh", opacity: 0, rotate: 0 }}
            animate={{ 
              y: "-100vh", 
              opacity: [0, 1, 1, 0],
              rotate: 720,
              scale: [0, 1, 1, 0.5]
            }}
            exit={{ opacity: 0 }}
            transition={{ 
              duration: 10, 
              ease: "linear",
              times: [0, 0.1, 0.9, 1]
            }}
            style={{ left: particle.x }}
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {Math.random() > 0.5 ? <Sparkles className="w-4 h-4 text-brand-gold" /> : <Star className="w-3 h-3 text-brand-rose" />}
            </motion.div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Mouse Follow Effect */}
      <motion.div
        className="absolute z-5 w-64 h-64 rounded-full bg-gradient-to-r from-brand-gold/20 to-brand-rose/20 blur-3xl pointer-events-none"
        animate={{
          x: mousePosition.x - 128,
          y: mousePosition.y - 128,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
        }}
      />

      {/* Main Content */}
      <motion.div
        className="z-10 text-center px-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          className="text-xs md:text-sm tracking-[0.4em] uppercase text-brand-stone mb-6"
          variants={itemVariants}
          animate={{
            opacity: [0.5, 1, 0.5],
            y: [0, -2, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          Visual Identity System
        </motion.p>

        <motion.h1
          className="font-serif text-6xl md:text-8xl lg:text-9xl tracking-tight text-brand-black mb-4 relative"
          variants={itemVariants}
        >
          <motion.span
            className="inline-block"
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            VELOUR
          </motion.span>
          
          <motion.span
            className="font-light italic mx-4 inline-block"
            animate={{
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{ scale: 1.2, rotate: 15 }}
          >
            &amp;
          </motion.span>
          
          <motion.span
            className="inline-block"
            whileHover={{ scale: 1.05, rotate: -2 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            VOGUE
          </motion.span>

          {/* Animated Underline */}
          <motion.div
            className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-brand-gold via-brand-rose to-brand-gold"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1, duration: 1.5, ease: "easeInOut" }}
            style={{ originX: 0.5 }}
          />
        </motion.h1>

        <motion.div
          className="w-px h-24 bg-brand-black mx-auto my-8"
          variants={itemVariants}
          animate={{
            height: [96, 120, 96],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.p
          className="font-serif italic text-xl md:text-2xl text-brand-charcoal max-w-lg mx-auto leading-relaxed relative"
          variants={itemVariants}
        >
          <motion.span
            className="inline-block"
            animate={{
              backgroundPosition: ["-100% 0", "100% 0"],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              background: "linear-gradient(90deg, transparent, rgba(212, 165, 116, 0.3), transparent)",
              backgroundSize: "200% 100%",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
            }}
          >
            "Where shadows meet structure."
          </motion.span>
          
          {/* Floating Icons */}
          <motion.div
            className="absolute -top-4 -right-4"
            animate={floatingVariants}
            variants="float"
          >
            <Heart className="w-4 h-4 text-brand-rose" />
          </motion.div>
          
          <motion.div
            className="absolute -bottom-4 -left-4"
            animate={floatingVariants}
            variants="float"
            transition={{ delay: 2 }}
          >
            <Zap className="w-4 h-4 text-brand-gold" />
          </motion.div>
        </motion.p>
      </motion.div>

      {/* Animated Scroll Indicator */}
      <motion.a
        href="#identity"
        className="absolute bottom-12 w-full flex justify-center cursor-pointer z-10"
        aria-label="Scroll to content"
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={{ scale: 1.2 }}
        whileTap={{ scale: 0.9 }}
      >
        <motion.div
          variants={glowVariants}
          animate="glow"
          className="p-3 rounded-full bg-brand-black/10 backdrop-blur-sm"
        >
          <motion.svg
            className="w-6 h-6 text-brand-black"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            animate={{
              y: [0, 5, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </motion.svg>
        </motion.div>
      </motion.a>
    </section>
  );
};

export default Hero;