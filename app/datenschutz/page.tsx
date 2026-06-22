export default function DatenschutzPage() {
  return (
    <div className="container py-16 max-w-3xl prose prose-gray">
      <h1>Datenschutzerklärung</h1>

      <h2>1. Verantwortlicher</h2>
      <p>
        lucid-check.de<br />
        Musterstraße 123<br />
        10115 Berlin<br />
        E-Mail: kontakt@lucid-check.de
      </p>

      <h2>2. Erhebung und Speicherung personenbezogener Daten</h2>
      <p>
        Wir erheben und verarbeiten personenbezogene Daten nur, soweit dies zur Bereitstellung
        unserer Dienste erforderlich ist. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO
        (Vertragserfüllung) und Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse).
      </p>

      <h3>Bei der Registrierung</h3>
      <p>
        Bei der Erstellung eines Benutzerkontos erfassen wir folgende Daten:
      </p>
      <ul>
        <li>E-Mail-Adresse</li>
        <li>Firmenname</li>
        <li>Anschrift</li>
        <li>Steuernummer</li>
      </ul>

      <h3>Bei der Nutzung unseres Dienstes</h3>
      <p>
        Wir speichern die von Ihnen eingegebenen Verpackungsdaten, erstellte Berichte und
        Fristen-Informationen für die Dauer Ihrer Kontonutzung.
      </p>

      <h2>3. Weitergabe von Daten</h2>
      <p>
        Eine Weitergabe Ihrer Daten erfolgt ausschließlich an folgende Dienstleister im Rahmen
        der Auftragsverarbeitung:
      </p>
      <ul>
        <li>Supabase (Datenbankhosting, USA)</li>
        <li>Stripe (Zahlungsabwicklung, USA)</li>
        <li>SendGrid / Resend (E-Mail-Versand, USA)</li>
      </ul>
      <p>
        Mit allen Dienstleistern bestehen Auftragsverarbeitungsverträge gemäß Art. 28 DSGVO.
      </p>

      <h2>4. Speicherdauer</h2>
      <p>
        Wir speichern Ihre Daten nur so lange, wie es für die Erbringung unserer Dienstleistungen
        erforderlich ist oder gesetzliche Aufbewahrungspflichten bestehen. Nach Löschung Ihres
        Kontos werden Ihre Daten innerhalb von 30 Tagen gelöscht.
      </p>

      <h2>5. Ihre Rechte</h2>
      <p>Sie haben jederzeit das Recht auf:</p>
      <ul>
        <li>Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO)</li>
        <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
        <li>Löschung Ihrer Daten (Art. 17 DSGVO)</li>
        <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
        <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
        <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
      </ul>
      <p>
        Zur Ausübung Ihrer Rechte wenden Sie sich bitte an: kontakt@lucid-check.de
      </p>

      <h2>6. Cookies</h2>
      <p>
        Diese Website verwendet Cookies für die Authentifizierung und zur Verbesserung der
        Benutzererfahrung. Sie können die Speicherung von Cookies in Ihren Browser-Einstellungen
        deaktivieren.
      </p>

      <h2>7. Beschwerderecht</h2>
      <p>
        Sie haben das Recht, sich bei der zuständigen Aufsichtsbehörde für den Datenschutz zu
        beschweren: Berliner Beauftragte für Datenschutz und Informationsfreiheit.
      </p>
    </div>
  )
}
