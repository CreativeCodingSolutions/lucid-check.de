"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, AlertTriangle, CheckCircle, Clock } from "lucide-react"

const MOCK_DEADLINES = [
  {
    id: "1",
    title: "Quartalsmeldung Q2 2026",
    due: "15.07.2026",
    category: "quarterly_report",
    status: "upcoming",
  },
  {
    id: "2",
    title: "Jährliche Bestandsaktualisierung",
    due: "31.12.2026",
    category: "annual_update",
    status: "pending",
  },
]

const STATUS_ICONS = {
  upcoming: Clock,
  pending: AlertTriangle,
  completed: CheckCircle,
}

export function DeadlineCalendar() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-secondary" />
          Bevorstehende Fristen
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {MOCK_DEADLINES.map((deadline) => {
            const Icon = STATUS_ICONS[deadline.status as keyof typeof STATUS_ICONS]
            return (
              <div key={deadline.id} className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0">
                <div className="flex items-start gap-3">
                  <Icon className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">{deadline.title}</p>
                    <p className="text-xs text-muted-foreground">Fällig: {deadline.due}</p>
                  </div>
                </div>
                <Badge variant={deadline.status === "upcoming" ? "secondary" : "outline"}>
                  {deadline.status === "upcoming" ? "Bald fällig" : "Ausstehend"}
                </Badge>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
