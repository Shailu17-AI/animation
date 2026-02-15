import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  distance?: number;
  className?: string;
}

const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  delay = 0,
  duration = 0.8,
  direction = 'up',
  distance = 50,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const getInitialTransform = () => {
    switch (direction) {
      case 'up':
        return { y: distance, opacity: 0 };
      case 'down':
        return { y: -distance, opacity: 0 };
      case 'left':
        return { x: distance, opacity: 0 };
      case 'right':
        return { x: -distance, opacity: 0 };
      default:
        return { y: distance, opacity: 0 };
    }
  };

  const getParallaxTransform = () => {
    switch (direction) {
      case 'up':
        return useTransform(scrollYProgress, [0, 1], [distance * 0.3, -distance * 0.3]);
      case 'down':
        return useTransform(scrollYProgress, [0, 1], [-distance * 0.3, distance * 0.3]);
      case 'left':
        return useTransform(scrollYProgress, [0, 1], [distance * 0.3, -distance * 0.3]);
      case 'right':
        return useTransform(scrollYProgress, [0, 1], [-distance * 0.3, distance * 0.3]);
      default:
        return useTransform(scrollYProgress, [0, 1], [distance * 0.3, -distance * 0.3]);
    }
  };

  const parallaxTransform = getParallaxTransform();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={getInitialTransform()}
      animate={isInView ? { x: 0, y: 0, opacity: 1 } : getInitialTransform()}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      whileInView={{
        y: direction === 'up' || direction === 'down' ? parallaxTransform : 0,
        x: direction === 'left' || direction === 'right' ? parallaxTransform : 0,
      }}
      viewport={{ once: false, amount: 0.3 }}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;
