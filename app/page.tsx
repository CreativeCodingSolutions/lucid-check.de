import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ShieldCheck, AlertTriangle, FileText, Calendar, CheckCircle, ArrowRight } from "lucide-react"

export default function LandingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />
        <div className="container relative py-20 md:py-32">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border bg-muted px-4 py-1.5 text-sm text-muted-foreground">
              <AlertTriangle className="h-4 w-4 text-destructive" />
              VerpackG – Ihre gesetzliche Pflicht ab sofort
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Vermeiden Sie{" "}
              <span className="text-destructive">Amazon-Verkaufssperren</span>{" "}
              durch fehlende LUCID-Registrierung
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Seit 2025 blockiert Amazon aktiv Händler ohne LUCID-Registrierung.
              lucid-check.de begleitet Sie durch den gesamten Compliance-Prozess –
              von der Registrierung bis zur quartalsweisen Meldung.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup">
                <Button size="lg" className="text-base">
                  Jetzt kostenlos starten
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="/pricing">
                <Button size="lg" variant="outline" className="text-base">
                  Preise ansehen
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Point: Amazon Block */}
      <section className="border-t bg-muted/30">
        <div className="container py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border bg-destructive/10 text-destructive px-4 py-1.5 text-sm font-medium">
                <AlertTriangle className="h-4 w-4" />
                Akute Gefahr für Ihren Shop
              </div>
              <h2 className="text-3xl font-bold">Amazon sperrt Händler ohne LUCID-Eintrag</h2>
              <p className="text-muted-foreground">
                Seit dem 1. Juli 2025 setzt Amazon die VerpackG-Compliance rigoros durch.
                Händler, die nicht im LUCID-Verpackungsregister registriert sind, erhalten
                nach einer Abmahnung eine Verkaufssperre. Ihre Listings werden deaktiviert –
                oft über Nacht und ohne Vorwarnung.
              </p>
              <ul className="space-y-3">
                {[
                  "Verkaufssperre für betroffene ASINs",
                  "Lagerbestand wird eingeschränkt",
                  "Wiederherstellung dauert Wochen",
                  "Bußgelder bis zu 50.000 € möglich",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-card border rounded-xl p-8 shadow-lg">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-destructive font-semibold">
                  <AlertTriangle className="h-5 w-5" />
                  Beispiel: Amazon-Verstoßmeldung
                </div>
                <div className="bg-muted rounded-lg p-4 text-sm space-y-2 font-mono">
                  <p>Betreff: Verstoß gegen VerpackG</p>
                  <p>Sehr geehrter Verkäufer,</p>
                  <p>Ihre Listings wurden gemäß unserer Richtlinie zu Abfallgesetzen
                  deaktiviert. Grund: fehlende Registrierung im LUCID-Verpackungsregister.</p>
                  <p className="text-destructive font-bold">Maßnahme: Verkauf gesperrt</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container py-16">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold">Alles für Ihre LUCID-Compliance</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Wir begleiten Sie Schritt für Schritt – von der Erstregistrierung bis zur
            fristgerechten Quartalsmeldung.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: FileText,
              title: "Registrierungs-Wizard",
              desc: "Geführte Schritt-für-Schritt-Anleitung durch die LUCID-Registrierung mit allen benötigten Unterlagen.",
            },
            {
              icon: Calendar,
              title: "Fristen-Manager",
              desc: "Automatische Erinnerungen an Quartalsmeldungen und jährliche Aktualisierungen. Nie wieder Fristen verpassen.",
            },
            {
              icon: ShieldCheck,
              title: "Report-Generator",
              desc: "Erstellen Sie konforme Quartalsberichte nach Materialart. PDF-Export für Ihre Unterlagen.",
            },
          ].map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <feature.icon className="h-10 w-10 text-secondary mb-2" />
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-t bg-muted/30">
        <div className="container py-16">
          <h2 className="text-3xl font-bold text-center mb-12">So einfach geht&apos;s</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Registrieren", desc: "Erstellen Sie Ihr Konto in 2 Minuten." },
              { step: "2", title: "Wizard ausfüllen", desc: "Unser Formular führt Sie durch alle Angaben." },
              { step: "3", title: "Fristen im Blick", desc: "Dashboard zeigt alle wichtigen Termine." },
              { step: "4", title: "Meldungen einreichen", desc: "Quartalsberichte erstellen und versenden." },
            ].map((item) => (
              <div key={item.step} className="text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto">
                  {item.step}
                </div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container py-16">
        <div className="bg-gradient-to-r from-primary to-primary/80 rounded-xl p-12 text-center text-primary-foreground">
          <h2 className="text-3xl font-bold mb-4">Bereit für Ihre LUCID-Compliance?</h2>
          <p className="text-lg mb-8 opacity-90 max-w-xl mx-auto">
            Starten Sie noch heute und schützen Sie Ihren Online-Handel vor Verkaufssperren.
          </p>
          <Link href="/signup">
            <Button size="lg" variant="secondary" className="text-base">
              Kostenloses Konto erstellen
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
