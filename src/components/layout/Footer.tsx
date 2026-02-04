import { Link } from "react-router-dom";
import { Phone, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/config/siteConfig";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      <div className="container-site py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">E</span>
              </div>
              <div>
                <p className="font-semibold leading-tight">{SITE_CONFIG.shortName}</p>
                <p className="text-sm opacity-70">{SITE_CONFIG.category}</p>
              </div>
            </div>
            <p className="text-sm opacity-80 max-w-md">
              Studio dentistico professionale a Monza. Ci prendiamo cura del tuo sorriso 
              con competenza, tecnologie moderne e un approccio personalizzato.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Contatti</h3>
            <div className="space-y-3 text-sm opacity-80">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{SITE_CONFIG.address.full}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0" />
                <a 
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="hover:text-primary transition-colors"
                >
                  {SITE_CONFIG.phoneFormatted}
                </a>
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold mb-4">Link Utili</h3>
            <div className="space-y-2 text-sm">
              <Link 
                to="/servizi" 
                className="block opacity-80 hover:opacity-100 hover:text-primary transition-colors"
              >
                Servizi
              </Link>
              <Link 
                to="/contatti" 
                className="block opacity-80 hover:opacity-100 hover:text-primary transition-colors"
              >
                Contatti
              </Link>
              <Link 
                to="/privacy" 
                className="block opacity-80 hover:opacity-100 hover:text-primary transition-colors"
              >
                Privacy Policy
              </Link>
              <Link 
                to="/cookie" 
                className="block opacity-80 hover:opacity-100 hover:text-primary transition-colors"
              >
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-background/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-70">
            <p>© {currentYear} {SITE_CONFIG.name}. Tutti i diritti riservati.</p>
            <p>P.IVA: {SITE_CONFIG.vatNumber}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
