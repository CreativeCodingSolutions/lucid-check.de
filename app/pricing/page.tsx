import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, ArrowRight } from "lucide-react"

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    price: "29",
    description: "Für Einzelhändler mit einfachen Anforderungen",
    features: [
      "LUCID-Registrierungs-Wizard",
      "Dashboard mit Fristenkalender",
      "Quartalsbericht-Generator",
      "E-Mail-Benachrichtigungen",
      "Basis-Support per E-Mail",
    ],
    cta: "Starter starten",
    popular: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: "59",
    description: "Für wachsende Händler mit mehreren Vertriebswegen",
    features: [
      "Alle Starter-Funktionen",
      "Multi-Channel-Verwaltung (Amazon, Shopify, eBay)",
      "Automatische Fristen-Erinnerungen (E-Mail + SMS)",
      "PDF-Export quartalsfein",
      "Prioritäts-Support (E-Mail + Telefon)",
      "Jährliche Compliance-Prüfung",
    ],
    cta: "Pro starten",
    popular: true,
  },
]

export default function PricingPage() {
  return (
    <div className="container py-16">
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl font-bold">Transparente Preise</h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Wählen Sie den Tarif, der zu Ihrem Unternehmen passt. Beide Tarife beinhalten eine
          14-tägige kostenlose Testphase.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
        {PLANS.map((plan) => (
          <Card key={plan.id} className={plan.popular ? "border-secondary shadow-lg relative" : ""}>
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge className="bg-secondary text-secondary-foreground">Empfohlen</Badge>
              </div>
            )}
            <CardHeader className="text-center pb-0">
              <CardTitle className="text-2xl">{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="text-center pt-6">
              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground"> € / Monat</span>
              </div>
              <ul className="space-y-3 text-left">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant={plan.popular ? "default" : "outline"} asChild>
                <Link href="/signup">
                  {plan.cta}
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="text-center mt-12 text-sm text-muted-foreground">
        <p>Alle Preise zzgl. gesetzlicher MwSt. Monatlich kündbar.</p>
        <p className="mt-1">
          14 Tage kostenlos testen – keine Zahlungsdaten erforderlich.
        </p>
      </div>
    </div>
  )
}
