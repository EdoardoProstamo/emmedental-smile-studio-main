import studioImage from "@/assets/studio-interior.jpg";

export function StudioSection() {
  return (
    <section className="section-padding bg-background">
      <div className="container-site">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-elevated">
            <img
              src={studioImage}
              alt="Sala d'attesa dello Studio Dentistico Emmedental a Monza"
              className="w-full h-[350px] lg:h-[450px] object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-primary text-sm font-medium mb-4">
              Lo Studio
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Un ambiente moderno e accogliente
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Lo Studio Dentistico Emmedental è situato nel cuore di Monza, 
                facilmente raggiungibile e dotato di tutti i comfort per rendere 
                la tua esperienza il più piacevole possibile.
              </p>
              <p>
                I nostri ambienti sono progettati per farti sentire a tuo agio: 
                dalla sala d'attesa luminosa e confortevole alle sale operative 
                dotate delle più moderne tecnologie odontoiatriche.
              </p>
              <p>
                Il nostro team è sempre pronto ad accoglierti con professionalità 
                e cortesia, perché crediamo che un sorriso sano inizi da un'esperienza 
                positiva.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
