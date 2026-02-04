import { Layout } from "@/components/layout/Layout";
import { SITE_CONFIG } from "@/config/siteConfig";

export default function Privacy() {
  return (
    <Layout>
      <section className="section-padding bg-background">
        <div className="container-site max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
            Privacy Policy
          </h1>

          <div className="prose prose-slate max-w-none">
            <p className="text-muted-foreground mb-6">
              Ultimo aggiornamento: Febbraio 2025
            </p>

            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">
              1. Titolare del trattamento
            </h2>
            <p className="text-muted-foreground mb-4">
              Il Titolare del trattamento dei dati personali è:<br />
              <strong className="text-foreground">{SITE_CONFIG.name}</strong><br />
              {SITE_CONFIG.address.full}<br />
              P.IVA: {SITE_CONFIG.vatNumber}<br />
              Tel: {SITE_CONFIG.phoneFormatted}
            </p>

            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">
              2. Tipologie di dati raccolti
            </h2>
            <p className="text-muted-foreground mb-4">
              Il presente sito web non raccoglie automaticamente dati personali degli utenti. 
              Non sono presenti form di contatto, cookie di profilazione o strumenti di 
              tracciamento analytics.
            </p>
            <p className="text-muted-foreground mb-4">
              Gli unici dati eventualmente raccolti sono quelli che l'utente fornisce 
              volontariamente contattando lo studio telefonicamente.
            </p>

            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">
              3. Finalità del trattamento
            </h2>
            <p className="text-muted-foreground mb-4">
              I dati personali eventualmente forniti dall'utente saranno trattati per:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
              <li>Rispondere alle richieste di informazioni</li>
              <li>Gestire appuntamenti e prenotazioni</li>
              <li>Erogare i servizi odontoiatrici richiesti</li>
              <li>Adempiere agli obblighi di legge</li>
            </ul>

            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">
              4. Base giuridica del trattamento
            </h2>
            <p className="text-muted-foreground mb-4">
              Il trattamento dei dati personali è effettuato sulla base del consenso 
              dell'interessato, dell'esecuzione di un contratto e dell'adempimento 
              di obblighi legali.
            </p>

            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">
              5. Conservazione dei dati
            </h2>
            <p className="text-muted-foreground mb-4">
              I dati personali saranno conservati per il tempo necessario al conseguimento 
              delle finalità per le quali sono trattati e comunque non oltre i termini 
              previsti dalla normativa vigente.
            </p>

            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">
              6. Diritti dell'interessato
            </h2>
            <p className="text-muted-foreground mb-4">
              L'interessato ha il diritto di:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
              <li>Accedere ai propri dati personali</li>
              <li>Ottenere la rettifica dei dati inesatti</li>
              <li>Richiedere la cancellazione dei dati</li>
              <li>Limitare il trattamento dei dati</li>
              <li>Opporsi al trattamento</li>
              <li>Richiedere la portabilità dei dati</li>
            </ul>
            <p className="text-muted-foreground mb-4">
              Per esercitare tali diritti, l'interessato può contattare il Titolare 
              del trattamento ai recapiti sopra indicati.
            </p>

            <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">
              7. Modifiche alla Privacy Policy
            </h2>
            <p className="text-muted-foreground mb-4">
              Il Titolare si riserva il diritto di apportare modifiche alla presente 
              Privacy Policy in qualsiasi momento, dandone pubblicità agli utenti 
              su questa pagina.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
