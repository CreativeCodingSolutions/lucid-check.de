"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Menu, X, ShieldCheck } from "lucide-react"
import { useState } from "react"

const NAV_ITEMS = [
  { href: "/", label: "Start" },
  { href: "/pricing", label: "Preise" },
  { href: "/register", label: "Registrierung" },
]

export function Header() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <ShieldCheck className="h-6 w-6 text-primary" />
          <span>lucid-check<span className="text-secondary">.de</span></span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                pathname === item.href
                  ? "text-primary"
                  : "text-muted-foreground"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link href="/login">
            <Button variant="ghost" size="sm">Anmelden</Button>
          </Link>
          <Link href="/signup">
            <Button size="sm">Kostenlos starten</Button>
          </Link>
        </div>

        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menü"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t p-4 space-y-3">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "block text-sm font-medium",
                pathname === item.href ? "text-primary" : "text-muted-foreground"
              )}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <hr className="my-2" />
          <Link href="/login" onClick={() => setMobileOpen(false)}>
            <Button variant="ghost" size="sm" className="w-full">Anmelden</Button>
          </Link>
          <Link href="/signup" onClick={() => setMobileOpen(false)}>
            <Button size="sm" className="w-full">Kostenlos starten</Button>
          </Link>
        </div>
      )}
    </header>
  )
}
