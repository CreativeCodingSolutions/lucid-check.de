"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { createBrowserClient } from "@/lib/supabase"
import { CheckCircle, ChevronLeft, ChevronRight, Send } from "lucide-react"

interface FormData {
  companyName: string
  address: string
  taxId: string
  email: string
  packagingTypes: string[]
}

const PACKAGING_OPTIONS = [
  "Papier / Pappe / Karton",
  "Kunststoff",
  "Glas",
  "Aluminium",
  "Weißblech",
  "Verbundverpackungen",
  "Sonstige Verpackungen",
]

const DOCUMENTS_NEEDED = [
  "Gewerbeanmeldung / Handelsregisterauszug",
  "Steuernummer (Finanzamt)",
  "USt-IdNr. (falls vorhanden)",
  "Auflistung aller Verpackungsarten",
  "Voraussichtliche Jahresmenge pro Material",
  "Vollmacht (falls Registrierung durch Dritte)",
]

export function RegistrationWizard() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState<FormData>({
    companyName: "",
    address: "",
    taxId: "",
    email: "",
    packagingTypes: [],
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const router = useRouter()

  function update(field: keyof FormData, value: string | string[]) {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  function togglePackaging(type: string) {
    setFormData((prev) => ({
      ...prev,
      packagingTypes: prev.packagingTypes.includes(type)
        ? prev.packagingTypes.filter((t) => t !== type)
        : [...prev.packagingTypes, type],
    }))
  }

  async function handleSubmit() {
    setSubmitting(true)
    const supabase = createBrowserClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (user) {
      await supabase.from("profiles").upsert({
        id: user.id,
        company_name: formData.companyName,
        address: formData.address,
        tax_id: formData.taxId,
        packaging_types: formData.packagingTypes,
      })
    }

    // In v1: send email with registration checklist
    setSubmitted(true)
    setSubmitting(false)
  }

  if (submitted) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CheckCircle className="h-16 w-16 text-secondary mx-auto mb-4" />
          <CardTitle className="text-2xl">Registrierung gestartet!</CardTitle>
          <CardDescription>
            Wir haben Ihre Angaben erhalten. In Kürze erhalten Sie eine E-Mail mit der
            vollständigen Checkliste und den nächsten Schritten für Ihre LUCID-Registrierung.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <Button onClick={() => router.push("/dashboard")}>
            Zum Dashboard
          </Button>
        </CardContent>
      </Card>
    )
  }

  const totalSteps = 4
  const progress = (step / totalSteps) * 100

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Progress value={progress} className="h-2" />
      <p className="text-sm text-muted-foreground text-center">
        Schritt {step} von {totalSteps}
      </p>

      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>Unternehmensdaten</CardTitle>
            <CardDescription>Geben Sie Ihre Firmendaten ein.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="companyName">Firmenname *</Label>
              <Input
                id="companyName"
                value={formData.companyName}
                onChange={(e) => update("companyName", e.target.value)}
                placeholder="Muster GmbH"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Adresse (Hauptsitz) *</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => update("address", e.target.value)}
                placeholder="Musterstraße 1, 12345 Berlin"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="taxId">Steuernummer *</Label>
              <Input
                id="taxId"
                value={formData.taxId}
                onChange={(e) => update("taxId", e.target.value)}
                placeholder="12/345/67890"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">E-Mail *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="ihre@email.de"
                required
              />
            </div>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <Card>
          <CardHeader>
            <CardTitle>Verpackungsarten</CardTitle>
            <CardDescription>Wählen Sie alle Verpackungsarten aus, die Sie in Verkehr bringen.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {PACKAGING_OPTIONS.map((type) => (
              <div key={type} className="flex items-center gap-3">
                <Checkbox
                  id={type}
                  checked={formData.packagingTypes.includes(type)}
                  onCheckedChange={() => togglePackaging(type)}
                />
                <Label htmlFor={type} className="cursor-pointer">{type}</Label>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {step === 3 && (
        <Card>
          <CardHeader>
            <CardTitle>Benötigte Dokumente</CardTitle>
            <CardDescription>
              Halten Sie diese Dokumente bereit. Sie werden für die LUCID-Registrierung benötigt.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {DOCUMENTS_NEEDED.map((doc) => (
                <li key={doc} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {step === 4 && (
        <Card>
          <CardHeader>
            <CardTitle>Zusammenfassung</CardTitle>
            <CardDescription>Überprüfen Sie Ihre Angaben vor dem Absenden.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium">Firmenname</p>
              <p className="text-sm text-muted-foreground">{formData.companyName}</p>
            </div>
            <div>
              <p className="text-sm font-medium">Adresse</p>
              <p className="text-sm text-muted-foreground">{formData.address}</p>
            </div>
            <div>
              <p className="text-sm font-medium">Steuernummer</p>
              <p className="text-sm text-muted-foreground">{formData.taxId}</p>
            </div>
            <div>
              <p className="text-sm font-medium">E-Mail</p>
              <p className="text-sm text-muted-foreground">{formData.email}</p>
            </div>
            <div>
              <p className="text-sm font-medium">Verpackungsarten</p>
              <p className="text-sm text-muted-foreground">
                {formData.packagingTypes.length > 0
                  ? formData.packagingTypes.join(", ")
                  : "Keine ausgewählt"}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={() => setStep((s) => Math.max(1, s - 1))}
          disabled={step === 1}
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Zurück
        </Button>
        {step < totalSteps ? (
          <Button onClick={() => setStep((s) => s + 1)}>
            Weiter
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        ) : (
          <Button onClick={handleSubmit} disabled={submitting}>
            {submitting ? "Wird gesendet..." : "Registrierung absenden"}
            <Send className="h-4 w-4 ml-1" />
          </Button>
        )}
      </div>
    </div>
  )
}
