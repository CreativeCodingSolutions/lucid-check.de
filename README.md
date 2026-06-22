# lucid-check.de

**LUCID Verpackungsregister Compliance Monitor** – German-market B2B SaaS für E-Commerce-Händler (Amazon FBA, Shopify, eBay).

Hilft Händlern bei der Erfüllung ihrer Pflichten nach dem Verpackungsgesetz (VerpackG) – von der LUCID-Registrierung bis zur quartalsweisen Meldung.

## Tech Stack

- **Next.js 16** (App Router)
- **React 19**
- **Tailwind CSS v4** + shadcn/ui
- **Supabase** (Auth + PostgreSQL)
- **Stripe** (Zahlungen)
- **SendGrid / Resend** (E-Mail)

## Getting Started

### 1. Abhängigkeiten installieren

```bash
npm install
```

### 2. Umgebungsvariablen konfigurieren

Kopieren Sie `.env.local.example` nach `.env.local` und füllen Sie die Werte aus:

```bash
cp .env.local.example .env.local
```

### 3. Supabase Schema anwenden

Führen Sie das SQL-Schema aus `schema.sql` in Ihrem Supabase SQL-Editor aus, um die benötigten Tabellen zu erstellen.

### 4. Entwicklungsserver starten

```bash
npm run dev
```

### 5. Bauen für Produktion

```bash
npm run build
npm start
```

## Deployment (Vercel)

1. Repository mit Vercel verbinden
2. Umgebungsvariablen in Vercel setzen
3. Deploy

## Seiten

| Route | Beschreibung |
|-------|-------------|
| `/` | Landing Page |
| `/pricing` | Preise |
| `/register` | LUCID-Registrierungs-Wizard |
| `/dashboard` | Dashboard (geschützt) |
| `/report` | Quartalsbericht-Generator (geschützt) |
| `/login` | Login |
| `/signup` | Registrierung |
| `/impressum` | Impressum |
| `/datenschutz` | Datenschutzerklärung |
| `/agb` | AGB |

## Umgebungsvariablen

Siehe `.env.local.example` für alle benötigten Variablen.
