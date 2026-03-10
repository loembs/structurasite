import { motion } from "framer-motion";

const services = [
  {
    num: "I",
    title: "Peinture Intérieure",
    description: "Sublimez chaque pièce avec des finitions impeccables et des couleurs sur mesure pour un intérieur qui vous ressemble.",
    price: "À partir de 25€/m²",
  },
  {
    num: "II",
    title: "Peinture Extérieure",
    description: "Protégez et embellissez vos façades avec des peintures haute performance résistantes aux intempéries.",
    price: "À partir de 30€/m²",
  },
  {
    num: "III",
    title: "Effets Décoratifs",
    description: "Stuc vénitien, béton ciré, patines — des textures uniques qui transforment vos murs en œuvres d'art.",
    price: "À partir de 45€/m²",
  },
  {
    num: "IV",
    title: "Ravalement de Façade",
    description: "Redonnez vie à vos murs extérieurs avec un ravalement professionnel, durable et esthétique.",
    price: "Sur devis",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-32 md:py-48">
      <div className="max-w-[1600px] mx-auto px-8 md:px-16">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-2"
          >
            <span className="font-display text-7xl md:text-9xl font-light text-stroke-light">02</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-6"
          >
            <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-light leading-[0.95] text-foreground mb-8">
              Nos<br />
              <span className="italic">Services</span>
            </h2>
          </motion.div>
        </div>

        {/* Services list - editorial style */}
        <div className="space-y-0">
          {services.map((service, i) => (
            <motion.a
              key={service.title}
              href="#contact"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="group block border-t border-border py-10 md:py-14 grid grid-cols-12 gap-4 items-center cursor-pointer"
            >
              <span className="col-span-1 font-display text-lg text-muted-foreground/40 italic">
                {service.num}
              </span>
              <h3 className="col-span-11 md:col-span-4 font-display text-2xl md:text-4xl font-light text-foreground group-hover:text-accent transition-colors duration-700">
                {service.title}
              </h3>
              <p className="hidden md:block col-span-1" />
              <p className="col-span-11 md:col-span-4 font-body text-sm text-muted-foreground leading-relaxed mt-3 md:mt-0">
                {service.description}
              </p>
              <div className="hidden md:flex col-span-2 justify-end items-center gap-3">
                <span className="font-body text-[11px] tracking-wider text-muted-foreground group-hover:text-accent transition-colors duration-500">
                  {service.price}
                </span>
                <span className="block w-8 h-[1px] bg-muted-foreground/30 group-hover:w-14 group-hover:bg-accent transition-all duration-500" />
              </div>
            </motion.a>
          ))}
          <div className="border-t border-border" />
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
