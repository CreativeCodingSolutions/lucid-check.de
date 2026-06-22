"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

export function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent")
    if (!consent) setVisible(true)
  }, [])

  function accept() {
    localStorage.setItem("cookie-consent", "true")
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background p-4 shadow-lg">
      <div className="container flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          Diese Website verwendet Cookies, um Ihnen die bestmögliche Erfahrung zu bieten.
          Mit der Nutzung dieser Website stimmen Sie der Verwendung von Cookies zu.
        </p>
        <div className="flex gap-2 shrink-0">
          <Button size="sm" onClick={accept}>
            Akzeptieren
          </Button>
          <Button size="sm" variant="outline" onClick={() => setVisible(false)}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
