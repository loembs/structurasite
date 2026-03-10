import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import roomBefore from "@/assets/room-before.jpg";
import roomAfter from "@/assets/room-after.jpg";

interface RoomVisualizerProps {
  selectedColor: { name: string; hex: string } | null;
}

const roomTypes = [
  { id: "salon", label: "Salon" },
  { id: "chambre", label: "Chambre" },
  { id: "cuisine", label: "Cuisine" },
  { id: "couloir", label: "Couloir" },
];

const RoomVisualizer = ({ selectedColor }: RoomVisualizerProps) => {
  const [sliderPos, setSliderPos] = useState(50);
  const [activeRoom, setActiveRoom] = useState("salon");
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current || !isDragging.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pos = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(2, Math.min(98, pos)));
  }, []);

  const handleMouseDown = () => { isDragging.current = true; };
  const handleMouseUp = () => { isDragging.current = false; };

  return (
    <AnimatePresence>
      {selectedColor && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="py-20 md:py-32"
        >
          <div className="max-w-[1600px] mx-auto px-8 md:px-16">
            {/* Header */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
              <div className="lg:col-span-8">
                <motion.h2
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  className="font-display text-4xl md:text-6xl font-light text-foreground"
                >
                  Visualisez <span className="italic">le résultat</span>
                </motion.h2>
              </div>
              <div className="lg:col-span-4 flex items-end">
                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 border border-border"
                    style={{ backgroundColor: selectedColor.hex }}
                  />
                  <div>
                    <p className="font-body text-[11px] tracking-[0.2em] uppercase text-muted-foreground">
                      Couleur sélectionnée
                    </p>
                    <p className="font-display text-lg text-foreground">{selectedColor.name}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Room type tabs */}
            <div className="flex gap-1 mb-10">
              {roomTypes.map((room) => (
                <button
                  key={room.id}
                  onClick={() => setActiveRoom(room.id)}
                  className={`px-5 py-2.5 font-body text-[11px] tracking-[0.2em] uppercase transition-all duration-500 ${
                    activeRoom === room.id
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {room.label}
                </button>
              ))}
            </div>

            {/* Before/After slider */}
            <div
              ref={containerRef}
              className="relative w-full aspect-[16/10] md:aspect-[16/9] overflow-hidden cursor-col-resize select-none"
              onMouseDown={handleMouseDown}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onMouseMove={(e) => handleMove(e.clientX)}
              onTouchStart={handleMouseDown}
              onTouchEnd={handleMouseUp}
              onTouchMove={(e) => handleMove(e.touches[0].clientX)}
            >
              {/* After image (with color overlay) */}
              <div className="absolute inset-0">
                <img src={roomAfter} alt="Après" className="w-full h-full object-cover" />
                <div
                  className="absolute inset-0 mix-blend-multiply opacity-35"
                  style={{ backgroundColor: selectedColor.hex }}
                />
              </div>

              {/* Before image (clipped) */}
              <div
                className="absolute inset-0"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img src={roomBefore} alt="Avant" className="w-full h-full object-cover" />
              </div>

              {/* Labels */}
              <div className="absolute top-6 left-6">
                <span className="font-body text-[10px] tracking-[0.3em] uppercase text-foreground bg-background/80 backdrop-blur-sm px-4 py-2">
                  Avant
                </span>
              </div>
              <div className="absolute top-6 right-6">
                <span className="font-body text-[10px] tracking-[0.3em] uppercase text-background bg-foreground/80 backdrop-blur-sm px-4 py-2">
                  Après
                </span>
              </div>

              {/* Slider handle - minimal line */}
              <div
                className="absolute top-0 bottom-0 w-[1px] bg-white/80"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 border border-white/60 rounded-full flex items-center justify-center backdrop-blur-sm bg-white/10">
                  <span className="text-white text-xs">⟷</span>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-12 flex justify-between items-center">
              <p className="font-body text-xs text-muted-foreground max-w-sm leading-relaxed">
                Faites glisser le curseur pour visualiser la transformation. Cette simulation est indicative.
              </p>
              <a
                href="#contact"
                className="group font-body text-[11px] tracking-[0.25em] uppercase text-foreground flex items-center gap-4 hover:gap-6 transition-all duration-500"
              >
                <span>Devis pour cette couleur</span>
                <span className="block w-12 h-[1px] bg-foreground group-hover:w-20 transition-all duration-500" />
              </a>
            </div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
};

export default RoomVisualizer;
