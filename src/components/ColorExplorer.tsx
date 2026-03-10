import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const colorFamilies = [
  { id: "chauds", label: "Chauds" },
  { id: "froids", label: "Froids" },
  { id: "neutres", label: "Neutres" },
  { id: "pastels", label: "Pastels" },
  { id: "audacieux", label: "Audacieux" },
];

const colors: Record<string, Array<{ name: string; hex: string }>> = {
  chauds: [
    { name: "Terre de Sienne", hex: "#C4572A" },
    { name: "Ocre Doré", hex: "#C49A3C" },
    { name: "Rouge Brique", hex: "#9B3A2A" },
    { name: "Ambre Chaud", hex: "#D4883A" },
    { name: "Corail Tendre", hex: "#E07A5F" },
    { name: "Miel Doré", hex: "#C8A951" },
  ],
  froids: [
    { name: "Bleu Parisien", hex: "#2B4C7E" },
    { name: "Gris Orage", hex: "#5C6B7A" },
    { name: "Vert Forêt", hex: "#2D5F4A" },
    { name: "Bleu Glacier", hex: "#7BA7BC" },
    { name: "Ardoise", hex: "#4A5568" },
    { name: "Bleu Nuit", hex: "#1A365D" },
  ],
  neutres: [
    { name: "Blanc Cassé", hex: "#F5F0E8" },
    { name: "Greige", hex: "#B5A99A" },
    { name: "Taupe Élégant", hex: "#8B7D6B" },
    { name: "Gris Perle", hex: "#D1CCC5" },
    { name: "Lin Naturel", hex: "#C8B99A" },
    { name: "Coquille d'Œuf", hex: "#EDE5D8" },
  ],
  pastels: [
    { name: "Rose Poudré", hex: "#E8C1C5" },
    { name: "Menthe Glacée", hex: "#B8D8D0" },
    { name: "Lavande Douce", hex: "#C5B9D8" },
    { name: "Jaune Vanille", hex: "#F0E4C8" },
    { name: "Bleu Ciel", hex: "#B8D4E8" },
    { name: "Pêche Tendre", hex: "#F0D0B8" },
  ],
  audacieux: [
    { name: "Noir Absolu", hex: "#1A1A1A" },
    { name: "Émeraude", hex: "#2D6A4F" },
    { name: "Bordeaux Royal", hex: "#7A2340" },
    { name: "Bleu Royal", hex: "#1E3A8A" },
    { name: "Vert Impérial", hex: "#065F46" },
    { name: "Prune Profond", hex: "#581C87" },
  ],
};

interface ColorExplorerProps {
  onColorSelect: (color: { name: string; hex: string }) => void;
}

const ColorExplorer = ({ onColorSelect }: ColorExplorerProps) => {
  const [activeFamily, setActiveFamily] = useState("chauds");
  const [hoveredColor, setHoveredColor] = useState<string | null>(null);

  return (
    <section
      id="colors"
      className="py-32 md:py-48 relative overflow-hidden"
      style={{
        backgroundImage:
          "url('https://res.cloudinary.com/dlna2kuo1/image/upload/v1772727093/IMG_2881.JPG_bfuds8.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Voile esthétique par-dessus l'image pour améliorer la lisibilité */}
      <div className="absolute inset-0 bg-black/25 md:bg-black/20 mix-blend-multiply" />
      <div className="relative z-10 max-w-[1600px] mx-auto px-8 md:px-16">
        {/* Section number + header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-2"
          >
            <span className="font-display text-7xl md:text-9xl font-light text-stroke-light">01</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-6"
          >
            <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-light leading-[0.95] text-black mb-8">
              L'<span className="text-white">Art</span> de<br />
              <span className="italic">la Couleur</span>
            </h2>
            <p className="font-body text-sm font-semibold text-black max-w-md leading-relaxed">
              Plus de 200 teintes soigneusement sélectionnées pour sublimer chaque espace de votre intérieur. Explorez, ressentez, choisissez.
            </p>
          </motion.div>
        </div>

        {/* Category tabs - minimal */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-wrap gap-1 mb-20"
        >
          {colorFamilies.map((family) => (
            <button
              key={family.id}
              onClick={() => setActiveFamily(family.id)}
              className={`px-6 py-3 font-body text-[11px] tracking-[0.25em] uppercase transition-all duration-500 ${
                activeFamily === family.id
                  ? "bg-gold-gradient text-black"
                  : "text-cream hover:text-gold-gradient"
              }`}
            >
              {family.label}
            </button>
          ))}
        </motion.div>

        {/* Color grid - gallery style */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFamily}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 md:gap-12"
          >
            {colors[activeFamily].map((color, i) => (
              <motion.button
                key={color.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.25, 0.1, 0, 1] }}
                onClick={() => onColorSelect(color)}
                onMouseEnter={() => setHoveredColor(color.name)}
                onMouseLeave={() => setHoveredColor(null)}
                className="group flex flex-col items-start gap-5 text-left"
              >
                {/* Color swatch - rond, effet pinceau */}
                <div
                  className="relative w-full aspect-square overflow-hidden brush-swatch transition-all duration-700 ease-out group-hover:scale-[1.05] group-hover:shadow-2xl"
                  style={{ backgroundColor: color.hex }}
                />

                {/* Color name */}
                <div>
                  <p className="font-body text-[11px] tracking-[0.15em] uppercase text-black">
                    {color.name}
                  </p>
                  <p className="font-body text-[10px] text-cream mt-1 tracking-wider">
                    {color.hex}
                  </p>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ColorExplorer;
