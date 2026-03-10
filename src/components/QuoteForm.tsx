import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";

const roomTypes = ["Salon", "Chambre", "Cuisine", "Salle de bain", "Couloir", "Bureau"];
const finitions = ["Mat", "Satin", "Brillant", "Velours"];

const QuoteForm = () => {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    roomType: "",
    surface: "",
    color: "",
    finition: "",
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const updateForm = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const progress = (step / 3) * 100;

  return (
    <section id="contact" className="py-32 md:py-48">
      <div className="max-w-[1600px] mx-auto px-8 md:px-16">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-2"
          >
            <span className="font-display text-7xl md:text-9xl font-light text-stroke-light">03</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-6"
          >
            <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-light leading-[0.95] text-foreground mb-8">
              Votre<br />
              <span className="italic">Projet</span>
            </h2>
            <p className="font-body text-sm text-muted-foreground max-w-md leading-relaxed">
              Demande de devis gratuite et sans engagement. Nous vous répondons sous 24 heures.
            </p>
          </motion.div>
        </div>

        <div className="max-w-2xl">
          {/* Progress line */}
          <div className="relative h-[1px] bg-border mb-16">
            <motion.div
              className="absolute left-0 top-0 h-full bg-foreground"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
            <div className="flex justify-between pt-3">
              {["Espace", "Couleur", "Contact"].map((label, i) => (
                <span
                  key={label}
                  className={`font-body text-[10px] tracking-[0.2em] uppercase transition-colors duration-500 ${
                    step > i ? "text-foreground" : "text-muted-foreground/40"
                  }`}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="py-20 text-center"
            >
              <div className="w-16 h-16 bg-foreground flex items-center justify-center mx-auto mb-8">
                <Check className="w-8 h-8 text-background" />
              </div>
              <h3 className="font-display text-4xl font-light text-foreground mb-4">Merci</h3>
              <p className="font-body text-sm text-muted-foreground">
                Votre demande a bien été envoyée. Nous vous recontactons sous 24h.
              </p>
            </motion.div>
          ) : (
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.5, ease: [0.25, 0.1, 0, 1] }}
                  className="space-y-8"
                >
                  <h3 className="font-display text-2xl font-light text-foreground">Votre espace</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {roomTypes.map((room) => (
                      <button
                        key={room}
                        onClick={() => updateForm("roomType", room)}
                        className={`p-4 font-body text-[11px] tracking-[0.2em] uppercase transition-all duration-500 border ${
                          form.roomType === room
                            ? "bg-foreground text-background border-foreground"
                            : "border-border text-muted-foreground hover:text-foreground hover:border-foreground"
                        }`}
                      >
                        {room}
                      </button>
                    ))}
                  </div>
                  <div>
                    <label className="font-body text-[11px] tracking-[0.2em] uppercase text-muted-foreground block mb-3">
                      Superficie (m²)
                    </label>
                    <input
                      type="number"
                      value={form.surface}
                      onChange={(e) => updateForm("surface", e.target.value)}
                      placeholder="25"
                      className="w-full bg-transparent border-b border-border px-0 py-3 font-body text-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:border-foreground transition-colors duration-500"
                    />
                  </div>
                  <button
                    onClick={() => setStep(2)}
                    disabled={!form.roomType || !form.surface}
                    className="group font-body text-[11px] tracking-[0.3em] uppercase text-foreground flex items-center gap-4 disabled:opacity-30 disabled:cursor-not-allowed hover:gap-6 transition-all duration-500 mt-8"
                  >
                    <span>Continuer</span>
                    <span className="block w-12 h-[1px] bg-foreground group-hover:w-20 transition-all duration-500" />
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.5, ease: [0.25, 0.1, 0, 1] }}
                  className="space-y-8"
                >
                  <h3 className="font-display text-2xl font-light text-foreground">Couleur & finition</h3>
                  <div>
                    <label className="font-body text-[11px] tracking-[0.2em] uppercase text-muted-foreground block mb-3">
                      Couleur souhaitée
                    </label>
                    <input
                      type="text"
                      value={form.color}
                      onChange={(e) => updateForm("color", e.target.value)}
                      placeholder="Terre de Sienne, Bleu Parisien..."
                      className="w-full bg-transparent border-b border-border px-0 py-3 font-body text-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:border-foreground transition-colors duration-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {finitions.map((fin) => (
                      <button
                        key={fin}
                        onClick={() => updateForm("finition", fin)}
                        className={`p-3 font-body text-[11px] tracking-[0.2em] uppercase transition-all duration-500 border ${
                          form.finition === fin
                            ? "bg-foreground text-background border-foreground"
                            : "border-border text-muted-foreground hover:text-foreground hover:border-foreground"
                        }`}
                      >
                        {fin}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-6 mt-8">
                    <button
                      onClick={() => setStep(1)}
                      className="font-body text-[11px] tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-500"
                    >
                      Retour
                    </button>
                    <button
                      onClick={() => setStep(3)}
                      className="group font-body text-[11px] tracking-[0.3em] uppercase text-foreground flex items-center gap-4 hover:gap-6 transition-all duration-500"
                    >
                      <span>Continuer</span>
                      <span className="block w-12 h-[1px] bg-foreground group-hover:w-20 transition-all duration-500" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.5, ease: [0.25, 0.1, 0, 1] }}
                  className="space-y-6"
                >
                  <h3 className="font-display text-2xl font-light text-foreground">Vos coordonnées</h3>
                  {[
                    { field: "name", placeholder: "Votre nom", type: "text" },
                    { field: "email", placeholder: "Votre email", type: "email" },
                    { field: "phone", placeholder: "Votre téléphone", type: "tel" },
                  ].map((input) => (
                    <input
                      key={input.field}
                      type={input.type}
                      value={form[input.field as keyof typeof form]}
                      onChange={(e) => updateForm(input.field, e.target.value)}
                      placeholder={input.placeholder}
                      className="w-full bg-transparent border-b border-border px-0 py-3 font-body text-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:border-foreground transition-colors duration-500"
                    />
                  ))}
                  <textarea
                    value={form.message}
                    onChange={(e) => updateForm("message", e.target.value)}
                    placeholder="Détails supplémentaires..."
                    rows={3}
                    className="w-full bg-transparent border-b border-border px-0 py-3 font-body text-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:border-foreground transition-colors duration-500 resize-none"
                  />
                  <div className="flex gap-6 mt-8">
                    <button
                      onClick={() => setStep(2)}
                      className="font-body text-[11px] tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-500"
                    >
                      Retour
                    </button>
                    <button
                      onClick={handleSubmit}
                      disabled={!form.name || !form.email}
                      className="group font-body text-[11px] tracking-[0.3em] uppercase text-foreground flex items-center gap-4 disabled:opacity-30 disabled:cursor-not-allowed hover:gap-6 transition-all duration-500"
                    >
                      <span>Envoyer ma demande</span>
                      <span className="block w-12 h-[1px] bg-foreground group-hover:w-20 transition-all duration-500" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
};

export default QuoteForm;
