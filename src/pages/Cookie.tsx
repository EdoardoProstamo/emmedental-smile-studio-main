import { Layout } from "@/components/layout/Layout";
import { SITE_CONFIG } from "@/config/siteConfig";

export default function Cookie() {
  return (
    <Layout>
      <section className="section-padding bg-background">
        <div className="container-site max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
            Cookie Policy
          </h1>

          <div className="prose prose-slate max-w-none">
            <p className="text-muted-foreground mb-6">
              Ultimo aggiornamento: Febbraio 2025
            </p>

            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">
              1. Cosa sono i cookie
            </h2>
            <p className="text-muted-foreground mb-4">
              I cookie sono piccoli file di testo che i siti web visitati inviano 
              al browser dell'utente, dove vengono memorizzati per essere poi 
              ritrasmessi agli stessi siti alla successiva visita.
            </p>

            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">
              2. Cookie utilizzati da questo sito
            </h2>
            <p className="text-muted-foreground mb-4">
              <strong className="text-foreground">Il presente sito web non utilizza cookie di alcun tipo.</strong>
            </p>
            <p className="text-muted-foreground mb-4">
              In particolare, questo sito:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
              <li>Non utilizza cookie tecnici</li>
              <li>Non utilizza cookie di profilazione</li>
              <li>Non utilizza cookie di terze parti</li>
              <li>Non utilizza strumenti di analytics</li>
              <li>Non utilizza strumenti di tracciamento</li>
            </ul>

            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">
              3. Link a siti esterni
            </h2>
            <p className="text-muted-foreground mb-4">
              Il sito può contenere link a siti web esterni (es. Google Maps, 
              pagina Google Business). Questi siti hanno le proprie policy 
              sulla privacy e sui cookie, di cui il Titolare non è responsabile.
            </p>

            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">
              4. Contatti
            </h2>
            <p className="text-muted-foreground mb-4">
              Per qualsiasi domanda relativa alla presente Cookie Policy, 
              è possibile contattare:<br /><br />
              <strong className="text-foreground">{SITE_CONFIG.name}</strong><br />
              {SITE_CONFIG.address.full}<br />
              Tel: {SITE_CONFIG.phoneFormatted}
            </p>

            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">
              5. Modifiche alla Cookie Policy
            </h2>
            <p className="text-muted-foreground mb-4">
              Il Titolare si riserva il diritto di apportare modifiche alla presente 
              Cookie Policy in qualsiasi momento, dandone pubblicità agli utenti 
              su questa pagina.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
