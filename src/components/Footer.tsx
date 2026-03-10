const Footer = () => {
  return (
    <footer className="py-20 md:py-32">
      <div className="max-w-[1600px] mx-auto px-8 md:px-16">
        {/* Top divider */}
        <div className="art-line mb-20" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
          {/* Brand */}
          <div className="md:col-span-5">
            <h3 className="font-display text-5xl md:text-7xl font-light text-foreground leading-[0.95] mb-8">
              Structura
            </h3>
            <p className="font-body text-sm text-muted-foreground leading-relaxed max-w-sm">
              Artisans coloristes depuis 2010. Nous transformons vos espaces avec passion, précision et un sens aigu de la couleur.
            </p>
          </div>

          {/* Contact */}
          <div className="md:col-span-3 md:col-start-7">
            <p className="font-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-6">Contact</p>
            <div className="space-y-4">
              <a href="tel:+33612345678" className="block font-body text-sm text-foreground hover:text-accent transition-colors duration-500">
                +33 6 12 34 56 78
              </a>
              <a href="mailto:contact@structura.fr" className="block font-body text-sm text-foreground hover:text-accent transition-colors duration-500">
                contact@structura.fr
              </a>
              <p className="font-body text-sm text-muted-foreground">
                Paris & Île-de-France
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <p className="font-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-6">Navigation</p>
            <div className="space-y-3">
              {["Couleurs", "Services", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block font-body text-sm text-foreground hover:text-accent transition-colors duration-500"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="art-line mt-20 mb-8" />
        <div className="flex justify-between items-center">
          <p className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
            © 2024 Structura
          </p>
          <p className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
            Premium Painting
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
