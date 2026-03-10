import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 1200, suffix: "+", label: "Pièces transformées" },
  { value: 98, suffix: "%", label: "Clients satisfaits" },
  { value: 15, suffix: "", label: "Années d'expertise" },
  { value: 50, suffix: "+", label: "Teintes exclusives" },
];

const AnimatedCounter = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2500;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref} className="font-display text-6xl md:text-8xl font-light text-foreground">
      {count}<span className="text-accent">{suffix}</span>
    </span>
  );
};

const StatsSection = () => {
  return (
    <section className="py-32 md:py-48 relative">
      {/* Background accent line */}
      <div className="absolute top-0 left-0 right-0 art-line" />
      
      <div className="max-w-[1600px] mx-auto px-8 md:px-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-16 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="text-left"
            >
              <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              <div className="w-8 h-[1px] bg-accent/40 mt-6 mb-4" />
              <p className="font-body text-[11px] tracking-[0.2em] uppercase text-muted-foreground">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 art-line" />
    </section>
  );
};

export default StatsSection;
