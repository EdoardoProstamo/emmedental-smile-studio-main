import { Phone, MapPin, Clock, ExternalLink } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { SITE_CONFIG } from "@/config/siteConfig";

export default function Contatti() {
  return (
    <Layout>
      {/* Header */}
      <section className="bg-secondary py-16 md:py-20">
        <div className="container-site text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Contatti
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Vieni a trovarci
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Siamo nel cuore di Monza, facilmente raggiungibili. 
            Contattaci per prenotare un appuntamento.
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="section-padding bg-background">
        <div className="container-site max-w-4xl">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Address */}
            <div className="card-elevated p-6">
              <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Indirizzo</h2>
              <p className="text-muted-foreground mb-4">
                {SITE_CONFIG.address.street}<br />
                {SITE_CONFIG.address.postalCode} {SITE_CONFIG.address.city} ({SITE_CONFIG.address.province})
              </p>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
              >
                <span>Apri su Google Maps</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Phone */}
            <div className="card-elevated p-6">
              <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-4">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Telefono</h2>
              <p className="text-muted-foreground mb-4">
                Chiamaci per prenotare un appuntamento o per qualsiasi informazione.
              </p>
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="btn-cta inline-flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>{SITE_CONFIG.phoneFormatted}</span>
              </a>
            </div>
          </div>

          {/* Hours */}
          <div className="card-elevated p-6 mt-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-xl font-semibold text-foreground">Orari di apertura</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {SITE_CONFIG.hours.map((item) => (
                <div
                  key={item.day}
                  className="flex justify-between py-3 border-b border-border last:border-b-0 sm:last:border-b sm:[&:nth-last-child(2)]:border-b-0"
                >
                  <span className="text-muted-foreground">{item.day}</span>
                  <span className="font-medium text-foreground">{item.hours}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
