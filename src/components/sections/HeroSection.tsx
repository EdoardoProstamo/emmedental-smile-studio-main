import { Phone } from "lucide-react";
import { SITE_CONFIG } from "@/config/siteConfig";
import heroImage from "@/assets/hero-clinic.jpg";

export function HeroSection() {
  return (
    <section className="relative bg-secondary overflow-hidden">
      <div className="container-site">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[calc(100vh-5rem)] py-12 lg:py-0">
          {/* Text Content */}
          <div className="order-2 lg:order-1 animate-fade-up visible">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              Studio Dentistico a Monza
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
              Il tuo sorriso merita le{" "}
              <span className="text-primary">migliori cure</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              Da {SITE_CONFIG.shortName} ci prendiamo cura della salute dei tuoi denti 
              con professionalità, tecnologie moderne e un approccio personalizzato 
              per ogni paziente.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="btn-cta inline-flex items-center justify-center gap-2 text-center"
              >
                <Phone className="w-5 h-5" />
                <span>Prenota una visita</span>
              </a>
              <a
                href="#servizi"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-border bg-background text-foreground font-medium hover:bg-muted transition-colors"
              >
                Scopri i servizi
              </a>
            </div>
            {/* Quick Info */}
            <div className="mt-10 pt-8 border-t border-border">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-2xl font-bold text-primary">20+</p>
                  <p className="text-sm text-muted-foreground">Anni di esperienza</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary">1000+</p>
                  <p className="text-sm text-muted-foreground">Pazienti soddisfatti</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2">
            <div className="relative rounded-2xl overflow-hidden shadow-elevated">
              <img
                src={heroImage}
                alt="Interno dello Studio Dentistico Emmedental a Monza con poltrona odontoiatrica e reception moderna"
                className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
