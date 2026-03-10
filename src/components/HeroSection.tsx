import { motion } from "framer-motion";
import heroImage from "@/assets/hero-room.jpg";

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Top spacer (réduit sur mobile pour remonter le contenu) */}
      <div className="h-20 md:h-40" />

      {/* Main content - asymmetric layout */}
      <div className="flex-1 max-w-[1600px] mx-auto px-8 md:px-16 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left - Typography */}
        <div className="lg:col-span-5 relative z-10 flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.3 }}
            className="hidden md:block font-body text-[10px] tracking-[0.5em] uppercase text-muted-foreground mb-12"
          >
            Peinture de bâtiments & intérieurs ·
          </motion.p>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: 120 }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, delay: 0.5, ease: [0.25, 0.1, 0, 1] }}
              className="font-display text-[clamp(3.5rem,8vw,8rem)] leading-[0.9] font-light tracking-[-0.02em] text-foreground"
            >
              Trans
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: 120 }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, delay: 0.65, ease: [0.25, 0.1, 0, 1] }}
              className="font-display text-[clamp(3.5rem,8vw,8rem)] leading-[0.9] font-light tracking-[-0.02em] text-foreground italic"
            >
              formez
            </motion.h1>
          </div>
          <div className="overflow-hidden mt-2">
            <motion.h1
              initial={{ y: 120 }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, delay: 0.8, ease: [0.25, 0.1, 0, 1] }}
              className="font-display text-[clamp(3.5rem,8vw,8rem)] leading-[0.9] font-light tracking-[-0.02em] text-white"
            >
              vos murs.
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="mt-16 flex items-center gap-8"
          >
            <a
              href="#colors"
              className="group font-body text-[11px] tracking-[0.3em] uppercase text-foreground flex items-center gap-4 hover:gap-6 transition-all duration-500"
            >
              <span>Explorer les couleurs</span>
              <span className="block w-12 h-[1px] bg-foreground group-hover:w-20 transition-all duration-500" />
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2 }}
            className="mt-16 font-body text-xs text-muted-foreground leading-relaxed max-w-xs"
          >
            Intérieurs, façades, escaliers, halls d’immeuble : nous signons chaque surface avec une peinture premium, durable et parfaitement exécutée.
          </motion.p>
        </div>

        {/* Right - Hero image */}
        <div className="lg:col-span-7 relative">
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            transition={{ duration: 1.6, delay: 0.8, ease: [0.25, 0.1, 0, 1] }}
            className="relative aspect-[3/4] md:aspect-[4/5] lg:aspect-[3/4] overflow-hidden"
          >
            <img
              src="https://res.cloudinary.com/dlna2kuo1/image/upload/v1773146911/IMG_2882.JPG-removebg-preview_cqzurs.png"
              alt="Intérieur luxueux peint avec soin"
              className="w-full h-full object-cover"
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent" />
          </motion.div>

          {/* Floating caption */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 2.2 }}
            className="absolute -bottom-4 -left-4 md:left-8 md:-bottom-6 bg-background px-6 py-4"
          >
            <p className="font-display text-lg italic text-muted-foreground">
              "L'art de peindre, <br />autrement."
            </p>
          </motion.div>

          {/* Side text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2.5 }}
            className="hidden lg:block absolute -right-12 top-1/2 -translate-y-1/2 font-body text-[9px] tracking-[0.5em] uppercase text-muted-foreground [writing-mode:vertical-lr] rotate-180"
          >
            Premium painting · Since 2010
          </motion.p>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="pb-12 pt-8 flex justify-center"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-3"
        >
          <span className="font-body text-[9px] tracking-[0.4em] uppercase text-muted-foreground">Scroll</span>
          <div className="w-[1px] h-8 bg-muted-foreground/30" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
