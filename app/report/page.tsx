"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { createBrowserClient } from "@/lib/supabase"
import { ReportForm } from "@/components/ReportForm"

export default function ReportPage() {
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const supabase = createBrowserClient()
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) {
        router.push("/login?redirect=/report")
        return
      }
      setLoading(false)
    })
  }, [router])

  if (loading) return null

  return (
    <div className="container py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold">Quartalsbericht</h1>
        <p className="text-muted-foreground mt-2">
          Erstellen Sie Ihre LUCID-konforme Quartalsmeldung.
        </p>
      </div>
      <div className="max-w-2xl mx-auto">
        <ReportForm />
      </div>
    </div>
  )
}
