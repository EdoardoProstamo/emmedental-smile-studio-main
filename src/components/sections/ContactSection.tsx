import { Phone, MapPin, Clock, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/config/siteConfig";
import ctaImage from "@/assets/cta-clinic.jpg";

export function ContactSection() {
  return (
    <section className="section-padding bg-background">
      <div className="container-site">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image with CTA overlay */}
          <div className="relative rounded-2xl overflow-hidden min-h-[400px]">
            <img
              src={ctaImage}
              alt="Esterno dello Studio Dentistico Emmedental a Monza"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <h3 className="text-2xl font-bold text-background mb-3">
                Prenota la tua visita
              </h3>
              <p className="text-background/80 mb-6">
                Siamo pronti ad accoglierti nel nostro studio. Chiamaci per fissare un appuntamento.
              </p>
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="btn-cta inline-flex items-center gap-2"
              >
                <Phone className="w-5 h-5" />
                <span>Chiama {SITE_CONFIG.phoneFormatted}</span>
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-primary text-sm font-medium mb-4">
              Contattaci
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Vieni a trovarci
            </h2>

            <div className="space-y-6">
              {/* Address */}
              <div className="card-elevated p-5 flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Indirizzo</h4>
                  <p className="text-muted-foreground text-sm mb-2">
                    {SITE_CONFIG.address.full}
                  </p>
                  <a
                    href={SITE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-primary font-medium hover:underline"
                  >
                    <span>Apri su Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="card-elevated p-5 flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Telefono</h4>
                  <a
                    href={`tel:${SITE_CONFIG.phone}`}
                    className="text-primary font-medium hover:underline"
                  >
                    {SITE_CONFIG.phoneFormatted}
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="card-elevated p-5 flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground mb-3">Orari di apertura</h4>
                  <div className="space-y-2">
                    {SITE_CONFIG.hours.map((item) => (
                      <div
                        key={item.day}
                        className="flex justify-between text-sm"
                      >
                        <span className="text-muted-foreground">{item.day}</span>
                        <span className="font-medium text-foreground">{item.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
