"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { createBrowserClient } from "@/lib/supabase"
import { RegistrationWizard } from "@/components/RegistrationWizard"

export default function RegisterPage() {
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const supabase = createBrowserClient()
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) {
        router.push("/login?redirect=/register")
        return
      }
      setLoading(false)
    })
  }, [router])

  if (loading) return null

  return (
    <div className="container py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold">LUCID-Registrierung</h1>
        <p className="text-muted-foreground mt-2">
          Folgen Sie unserem geführten Wizard – in 4 Schritten zur vollständigen Registrierung.
        </p>
      </div>
      <RegistrationWizard />
    </div>
  )
}
