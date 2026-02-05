import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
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

export function ServicesSection() {
  // Show first 4 services on homepage
  const displayedServices = SERVICES.slice(0, 4);

  return (
    <section id="servizi" className="section-padding bg-background">
      <div className="container-site">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-primary text-sm font-medium mb-4">
            I Nostri Servizi
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Cure dentali complete
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Offriamo una gamma completa di servizi odontoiatrici per prenderci cura
            del tuo sorriso a 360 gradi.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedServices.map((service, index) => (
            <article
              key={service.id}
              className="card-elevated overflow-hidden group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={imageMap[service.image]}
                  alt={`${service.title} - Studio Dentistico Emmedental Monza`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <Link
            to="/servizi"
            className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
          >
            <span>Vedi tutti i servizi</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
