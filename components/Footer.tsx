import Link from "next/link"
import { ShieldCheck } from "lucide-react"

const FOOTER_LINKS = {
  Produkt: [
    { href: "/pricing", label: "Preise" },
    { href: "/register", label: "Registrierung" },
    { href: "/dashboard", label: "Dashboard" },
  ],
  Rechtliches: [
    { href: "/impressum", label: "Impressum" },
    { href: "/datenschutz", label: "Datenschutz" },
    { href: "/agb", label: "AGB" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t bg-muted/50 mt-auto">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 font-bold text-lg mb-4">
              <ShieldCheck className="h-5 w-5 text-primary" />
              <span>lucid-check.de</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Ihr zuverlässiger Partner für die LUCID-Verpackungsregister-Compliance.
            </p>
          </div>
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-sm mb-3">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} lucid-check.de. Alle Rechte vorbehalten.
        </div>
      </div>
    </footer>
  )
}
