"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Package, CheckCircle, AlertCircle } from "lucide-react"

const MOCK_PACKAGING = [
  { type: "Kartonagen (Papier/Pappe)", volume: "1.250 kg", status: "registered" },
  { type: "Kunststoffverpackungen", volume: "430 kg", status: "registered" },
  { type: "Glas", volume: "180 kg", status: "pending" },
  { type: "Aluminium", volume: "65 kg", status: "registered" },
]

export function RegistrationStatus() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="h-5 w-5 text-secondary" />
          Verpackungsarten & Volumen
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {MOCK_PACKAGING.map((item) => (
            <div key={item.type} className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0">
              <div className="flex items-start gap-3">
                {item.status === "registered" ? (
                  <CheckCircle className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-warning shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="font-medium text-sm">{item.type}</p>
                  <p className="text-xs text-muted-foreground">{item.volume} / Quartal</p>
                </div>
              </div>
              <Badge variant={item.status === "registered" ? "secondary" : "outline"}>
                {item.status === "registered" ? "Registriert" : "Ausstehend"}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
