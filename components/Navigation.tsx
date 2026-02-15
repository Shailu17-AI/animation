import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles, ChevronDown } from 'lucide-react';

const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMobileLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { href: '#identity', label: 'Identity', icon: '✦' },
    { href: '#collection', label: 'Collection', icon: '◈' },
    { href: '#system', label: 'System', icon: '◉' },
    { href: '#contact', label: 'Contact', icon: '✧' },
  ];

  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const linkVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  };

  const mobileMenuVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.3,
      },
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.3,
      },
    },
  };

  const mobileLinkVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 12,
      },
    },
    exit: {
      opacity: 0,
      y: -30,
      transition: {
        duration: 0.2,
      },
    },
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 px-8 py-6 flex justify-between items-center mix-blend-difference text-brand-cream ${
          scrolled && !mobileMenuOpen ? 'backdrop-blur-sm bg-black/5' : ''
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{
          type: "spring",
          stiffness: 100,
          damping: 20,
        }}
      >
        {/* Logo with Animation */}
        <motion.a
          href="#"
          onClick={scrollToTop}
          className="text-sm font-semibold tracking-widest uppercase z-50 relative cursor-pointer group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.span className="relative">
            V & V — Est. 2024
            <motion.div
              className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-gold to-brand-rose"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.3 }}
              style={{ originX: 0.5 }}
            />
          </motion.span>
          
          {/* Floating Sparkle */}
          <motion.div
            className="absolute -top-2 -right-2"
            animate={{
              rotate: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Sparkles className="w-3 h-3 text-brand-gold" />
          </motion.div>
        </motion.a>

        {/* Desktop Menu with Advanced Animations */}
        <motion.div
          className="hidden md:flex space-x-12 text-xs font-medium tracking-[0.2em] uppercase"
          variants={menuVariants}
          initial="hidden"
          animate="visible"
        >
          {navLinks.map((link, index) => (
            <motion.div
              key={link.href}
              className="relative"
              variants={linkVariants}
              onHoverStart={() => setHoveredLink(link.href)}
              onHoverEnd={() => setHoveredLink(null)}
            >
              <motion.a
                href={link.href}
                className="relative group flex items-center space-x-2"
                whileHover={{ y: -2 }}
                whileTap={{ y: 0 }}
              >
                <motion.span
                  className="text-brand-gold"
                  animate={{
                    rotate: hoveredLink === link.href ? 360 : 0,
                    scale: hoveredLink === link.href ? 1.2 : 1,
                  }}
                  transition={{
                    duration: 0.5,
                    ease: "easeInOut",
                  }}
                >
                  {link.icon}
                </motion.span>
                <span>{link.label}</span>
                
                {/* Hover Underline */}
                <motion.div
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-gold via-brand-rose to-brand-gold"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: hoveredLink === link.href ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  style={{ originX: 0.5 }}
                />
              </motion.a>

              {/* Floating Indicator */}
              <AnimatePresence>
                {hoveredLink === link.href && (
                  <motion.div
                    className="absolute -top-8 left-1/2 transform -translate-x-1/2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-4 h-4 text-brand-gold" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* Animated Mobile Menu Toggle */}
        <motion.button
          className="md:hidden z-50 relative focus:outline-none"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close Menu" : "Open Menu"}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <motion.div
            className="relative w-6 h-6"
            animate={mobileMenuOpen ? "open" : "closed"}
          >
            {/* Animated Hamburger Lines */}
            <motion.span
              className="absolute top-1/2 left-0 w-full h-0.5 bg-current transform -translate-y-1/2"
              animate={{
                rotate: mobileMenuOpen ? 45 : 0,
                y: mobileMenuOpen ? 0 : -8,
              }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className="absolute top-1/2 left-0 w-full h-0.5 bg-current transform -translate-y-1/2"
              animate={{
                opacity: mobileMenuOpen ? 0 : 1,
              }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className="absolute top-1/2 left-0 w-full h-0.5 bg-current transform -translate-y-1/2"
              animate={{
                rotate: mobileMenuOpen ? -45 : 0,
                y: mobileMenuOpen ? 0 : 8,
              }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
        </motion.button>
      </motion.nav>

      {/* Animated Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-brand-black text-brand-cream flex flex-col items-center justify-center space-y-8 md:hidden overflow-hidden"
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Background Animation */}
            <motion.div
              className="absolute inset-0 opacity-20"
              animate={{
                background: [
                  "radial-gradient(circle at 20% 50%, rgba(212, 165, 116, 0.3) 0%, transparent 50%)",
                  "radial-gradient(circle at 80% 50%, rgba(232, 180, 184, 0.3) 0%, transparent 50%)",
                  "radial-gradient(circle at 50% 50%, rgba(168, 181, 160, 0.3) 0%, transparent 50%)",
                ],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {navLinks.map((link, index) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={handleMobileLinkClick}
                className="text-2xl font-serif italic tracking-wider relative group"
                variants={mobileLinkVariants}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div className="flex items-center space-x-3">
                  <motion.span
                    className="text-brand-gold text-3xl"
                    animate={{
                      rotate: [0, 360],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear",
                      delay: index * 0.2,
                    }}
                  >
                    {link.icon}
                  </motion.span>
                  <span>{link.label}</span>
                </motion.div>
                
                {/* Animated Underline */}
                <motion.div
                  className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-gold to-brand-rose"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                  style={{ originX: 0.5 }}
                />
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;