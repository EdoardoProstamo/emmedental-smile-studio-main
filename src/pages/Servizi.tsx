import { Layout } from "@/components/layout/Layout";
import { SERVICES } from "@/config/siteConfig";

import serviceCheckup from "@/assets/service-checkup.jpg";
import serviceIgiene from "@/assets/IgienePrevenzione.png";
import serviceImplants from "@/assets/service-implants.jpg";
import serviceImplantologia from "@/assets/Implantologia.png";
import serviceWhitening from "@/assets/SbiancamentoDentale.png";
import serviceOrthodontics from "@/assets/service-orthodontics.jpg";
import serviceOrtodonziaConservativa from "@/assets/OdontoiatriaConservativa.png";

const imageMap: Record<string, string> = {
  "service-checkup": serviceCheckup,
  "IgienePrevenzione.png": serviceIgiene,
  "service-implants": serviceImplants,
  "Implantologia.png": serviceImplantologia,
  "SbiancamentoDentale.png": serviceWhitening,
  "service-orthodontics": serviceOrthodontics,
  "OdontoiatriaConservativa.png": serviceOrtodonziaConservativa,
};

export default function Servizi() {
  return (
    <Layout>
      {/* Header */}
      <section className="bg-secondary py-16 md:py-20">
        <div className="container-site text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            I Nostri Servizi
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Cure dentali complete
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Offriamo una gamma completa di trattamenti odontoiatrici per prenderci
            cura del tuo sorriso a 360 gradi.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <div className="space-y-16">
            {SERVICES.map((service, index) => (
              <article
                key={service.id}
                className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${index % 2 === 1 ? "lg:grid-flow-dense" : ""
                  }`}
              >
                {/* Image */}
                <div className={`${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                  <div className="rounded-2xl overflow-hidden shadow-elevated">
                    <img
                      src={imageMap[service.image]}
                      alt={`${service.title} - Studio Dentistico Emmedental Monza`}
                      className="w-full h-[280px] md:h-[350px] object-cover"
                    />
                  </div>
                </div>

                {/* Content */}
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                    {service.title}
                  </h2>
                  <p className="text-muted-foreground text-lg mb-6">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm">
                      Trattamento professionale
                    </span>
                    <span className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm">
                      Tecnologie moderne
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-primary">
        <div className="container-site text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
            Prenota una visita
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Il nostro team è pronto ad accoglierti per una prima visita conoscitiva
            e valutare insieme le tue esigenze.
          </p>
          <a
            href="tel:+393486906177"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-background text-foreground font-medium hover:bg-background/90 transition-colors"
          >
            Chiama ora: 348 690 6177
          </a>
        </div>
      </section>
    </Layout>
  );
}
