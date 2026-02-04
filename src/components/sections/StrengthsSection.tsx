import { Shield, Heart, Sparkles, Clock } from "lucide-react";
import { STRENGTHS } from "@/config/siteConfig";

const iconMap = {
  shield: Shield,
  heart: Heart,
  sparkles: Sparkles,
  clock: Clock,
};

export function StrengthsSection() {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-site">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Perché Sceglierci
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            La tua salute è la nostra priorità
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ci impegniamo ogni giorno per offrirti il miglior servizio possibile 
            in un ambiente accogliente e professionale.
          </p>
        </div>

        {/* Strengths Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STRENGTHS.map((strength, index) => {
            const IconComponent = iconMap[strength.icon as keyof typeof iconMap];
            return (
              <div
                key={index}
                className="card-elevated p-6 text-center"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {strength.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {strength.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
