"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Download } from "lucide-react"

const MATERIALS = [
  { key: "glass", label: "Glas" },
  { key: "paper", label: "Papier / Pappe / Karton" },
  { key: "plastic", label: "Kunststoff" },
  { key: "aluminum", label: "Aluminium" },
  { key: "tinplate", label: "Weißblech" },
  { key: "composite", label: "Verbundverpackungen" },
  { key: "other", label: "Sonstige" },
]

export function ReportForm() {
  const [year, setYear] = useState("2026")
  const [quarter, setQuarter] = useState("1")
  const [materials, setMaterials] = useState<Record<string, string>>({})

  function updateMaterial(key: string, value: string) {
    setMaterials((prev) => ({ ...prev, [key]: value }))
  }

  function generateReport() {
    const total = Object.values(materials).reduce((sum, v) => sum + (Number(v) || 0), 0)
    const lines = [
      "LUCID Quartalsbericht",
      "=".repeat(50),
      "",
      `Zeitraum: Q${quarter} ${year}`,
      `Erstellt am: ${new Date().toLocaleDateString("de-DE")}`,
      "",
      "Materialien:",
      "-".repeat(30),
    ]

    MATERIALS.forEach((mat) => {
      const val = materials[mat.key]
      if (val && Number(val) > 0) {
        lines.push(`${mat.label}: ${val} kg`)
      }
    })

    lines.push("")
    lines.push("-".repeat(30))
    lines.push(`Gesamt: ${total} kg`)
    lines.push("")
    lines.push("Dieser Bericht dient als Vorlage für Ihre Meldung an das LUCID-Verpackungsregister.")
    lines.push("Bitte übermitteln Sie die Daten fristgerecht über das LUCID-Portal.")

    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `LUCID-Bericht_Q${quarter}_${year}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-secondary" />
          Quartalsbericht erstellen
        </CardTitle>
        <CardDescription>
          Geben Sie Ihre Verpackungsmengen pro Material ein und generieren Sie einen konformen Bericht.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Jahr</Label>
            <Select value={year} onValueChange={setYear}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[2024, 2025, 2026, 2027].map((y) => (
                  <SelectItem key={y} value={String(y)}>{y}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Quartal</Label>
            <Select value={quarter} onValueChange={setQuarter}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">Q1 (Jan–Mär)</SelectItem>
                <SelectItem value="2">Q2 (Apr–Jun)</SelectItem>
                <SelectItem value="3">Q3 (Jul–Sep)</SelectItem>
                <SelectItem value="4">Q4 (Okt–Dez)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-medium">Materialien & Mengen (in kg)</h3>
          {MATERIALS.map((mat) => (
            <div key={mat.key} className="flex items-center gap-4">
              <Label className="w-48 shrink-0">{mat.label}</Label>
              <Input
                type="number"
                min="0"
                step="0.1"
                placeholder="0"
                value={materials[mat.key] || ""}
                onChange={(e) => updateMaterial(mat.key, e.target.value)}
              />
              <span className="text-sm text-muted-foreground w-8">kg</span>
            </div>
          ))}
        </div>

        <Button onClick={generateReport} className="w-full">
          <Download className="h-4 w-4 mr-2" />
          Bericht als PDF generieren
        </Button>
        <p className="text-xs text-muted-foreground text-center">
          Hinweis: In v1 erstellen wir eine Textvorlage. PDF-Export folgt in einer späteren Version.
        </p>
      </CardContent>
    </Card>
  )
}
