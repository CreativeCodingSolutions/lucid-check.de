import sgMail from "@sendgrid/mail"

if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY)
}

export async function sendEmail({
  to,
  subject,
  html,
}: {
  to: string
  subject: string
  html: string
}) {
  if (process.env.RESEND_API_KEY) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.FROM_EMAIL || "noreply@lucid-check.de",
        to,
        subject,
        html,
      }),
    })
    return res.json()
  }

  if (process.env.SENDGRID_API_KEY) {
    return sgMail.send({
      to,
      from: process.env.FROM_EMAIL || "noreply@lucid-check.de",
      subject,
      html,
    })
  }

  console.warn("No email provider configured. Email not sent.", { to, subject })
}
