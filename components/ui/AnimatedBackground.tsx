import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Star, Heart, Zap, Diamond } from 'lucide-react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  type: 'sparkle' | 'star' | 'heart' | 'zap' | 'diamond';
  color: string;
}

const AnimatedBackground: React.FC = () => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const generateParticles = () => {
      const types: Particle['type'][] = ['sparkle', 'star', 'heart', 'zap', 'diamond'];
      const colors = ['#D4A574', '#E8B4B8', '#A8B5A0', '#1A1A1A'];
      
      const newParticles: Particle[] = Array.from({ length: 30 }, (_, i) => ({
        id: Date.now() + i,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 20 + 10,
        duration: Math.random() * 15 + 10,
        delay: Math.random() * 5,
        type: types[Math.floor(Math.random() * types.length)],
        color: colors[Math.floor(Math.random() * colors.length)],
      }));

      setParticles(newParticles);
    };

    window.addEventListener('mousemove', handleMouseMove);
    generateParticles();
    const interval = setInterval(generateParticles, 15000);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(interval);
    };
  }, []);

  const getIcon = (type: Particle['type']) => {
    switch (type) {
      case 'sparkle': return <Sparkles />;
      case 'star': return <Star />;
      case 'heart': return <Heart />;
      case 'zap': return <Zap />;
      case 'diamond': return <Diamond />;
      default: return <Sparkles />;
    }
  };

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Mouse Follow Gradient */}
      <motion.div
        className="absolute w-96 h-96 rounded-full opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(212, 165, 116, 0.3) 0%, transparent 70%)',
        }}
        animate={{
          x: mousePosition.x - 192,
          y: mousePosition.y - 192,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
        }}
      />

      {/* Floating Particles */}
      <AnimatePresence>
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute"
            style={{
              left: particle.x,
              top: particle.y,
              color: particle.color,
            }}
            initial={{ 
              y: "100vh", 
              opacity: 0, 
              rotate: 0,
              scale: 0,
            }}
            animate={{ 
              y: "-100vh", 
              opacity: [0, 1, 1, 0],
              rotate: 720,
              scale: [0, 1, 1, 0.5],
              x: [0, Math.random() * 100 - 50, Math.random() * 100 - 50],
            }}
            exit={{ opacity: 0 }}
            transition={{ 
              duration: particle.duration, 
              ease: "linear",
              delay: particle.delay,
              times: [0, 0.1, 0.9, 1]
            }}
          >
            <motion.div
              style={{ fontSize: particle.size }}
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
              {getIcon(particle.type)}
            </motion.div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Morphing Background Blobs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
        style={{ backgroundColor: '#D4A574' }}
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 100, 0],
          y: [0, -50, 0],
          borderRadius: ["60% 40% 30% 70% / 60% 30% 70% 40%", "30% 60% 70% 40% / 50% 60% 30% 60%", "60% 40% 30% 70% / 60% 30% 70% 40%"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
        style={{ backgroundColor: '#E8B4B8' }}
        animate={{
          scale: [1.3, 1, 1.3],
          x: [0, -100, 0],
          y: [0, 50, 0],
          borderRadius: ["30% 60% 70% 40% / 50% 60% 30% 60%", "60% 40% 30% 70% / 60% 30% 70% 40%", "30% 60% 70% 40% / 50% 60% 30% 60%"],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 5,
        }}
      />

      <motion.div
        className="absolute bottom-1/4 left-1/3 w-80 h-80 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
        style={{ backgroundColor: '#A8B5A0' }}
        animate={{
          scale: [1, 1.4, 1],
          x: [50, -50, 50],
          y: [30, -30, 30],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 10,
        }}
      />
    </div>
  );
};

export default AnimatedBackground;
