import nodemailer from "nodemailer"
import { env } from "./env"
import type { NewLead } from "./db"

const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",
  port: 587,
  secure: false,
  auth: {
    user: env.SMTP_USER,
    pass: env.SMTP_PASS,
  },
})

const ADMIN_EMAIL = env.ADMIN_EMAIL

const DEMAND_LABELS: Record<string, string> = {
  maquillage: "Maquillage",
  robe: "Robe de mariée",
  soin: "Soin beauté",
  autre: "Autre",
}

const CONTACT_LABELS: Record<string, string> = {
  whatsapp: "WhatsApp",
  appel: "Appel téléphonique",
  email: "Email",
}

// ─── Layout commun ────────────────────────────────────────────────────────────

function wrapper(content: string): string {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
</head>
<body style="margin:0;padding:0;background:#f9f5f0;font-family:Georgia,serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f9f5f0;padding:40px 16px;">
<tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0"
  style="max-width:600px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.09);">

  <!-- EN-TÊTE -->
  <tr>
    <td style="background:linear-gradient(135deg,#1a0a00 0%,#3d1f00 100%);padding:44px 48px;text-align:center;">
      <p style="margin:0 0 6px;font-size:10px;letter-spacing:5px;color:#c9a96e;text-transform:uppercase;">Luxury Makeup Artist</p>
      <h1 style="margin:0;font-size:28px;font-weight:400;color:#f5e6c8;letter-spacing:3px;">Sarra Chorfane</h1>
      <p style="margin:14px 0 0;font-size:11px;color:#c9a96e;letter-spacing:2px;">✦ &nbsp; Beauté · Élégance · Raffinement &nbsp; ✦</p>
    </td>
  </tr>

  <!-- CONTENU -->
  <tr>
    <td style="padding:44px 48px;">
      ${content}
    </td>
  </tr>

  <!-- PIED DE PAGE -->
  <tr>
    <td style="background:#1a0a00;padding:28px 48px;text-align:center;">
      <p style="margin:0 0 6px;font-size:12px;color:#c9a96e;letter-spacing:1px;">Sarra Chorfane — Luxury Makeup Artist</p>
      <p style="margin:0;font-size:11px;color:#8a6a3a;">Tunisie &nbsp;·&nbsp; Sur rendez-vous uniquement</p>
    </td>
  </tr>

</table>
</td></tr>
</table>
</body>
</html>`
}

function infoRow(label: string, value: string | null | undefined): string {
  if (!value) return ""
  return `
  <tr>
    <td style="padding:11px 0;border-bottom:1px solid #f0e8d8;">
      <p style="margin:0;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#8a6a3a;">${label}</p>
      <p style="margin:5px 0 0;font-size:15px;color:#1a0a00;">${value}</p>
    </td>
  </tr>`
}

// ─── Email de confirmation client ─────────────────────────────────────────────

function clientHtml(data: NewLead): string {
  return wrapper(`
    <p style="margin:0 0 6px;font-size:10px;letter-spacing:3px;text-transform:uppercase;color:#c9a96e;">
      Confirmation de demande
    </p>
    <h2 style="margin:0 0 28px;font-size:24px;font-weight:400;color:#1a0a00;">
      Merci, ${data.nom}&nbsp;✨
    </h2>

    <p style="font-size:15px;color:#5a4a3a;line-height:1.8;margin:0 0 32px;">
      Votre demande a bien été reçue. Je vous contacterai très prochainement par
      <strong style="color:#1a0a00;">${CONTACT_LABELS[data.contactMethod ?? ""] ?? data.contactMethod}</strong>
      pour confirmer votre rendez-vous.
    </p>

    <!-- Récapitulatif -->
    <div style="background:#fdf8f2;border:1px solid #e8d8b8;border-radius:8px;padding:28px;margin-bottom:36px;">
      <p style="margin:0 0 18px;font-size:10px;letter-spacing:3px;text-transform:uppercase;color:#c9a96e;">
        Récapitulatif de votre demande
      </p>
      <table width="100%" cellpadding="0" cellspacing="0">
        ${infoRow("Prestation", DEMAND_LABELS[data.demandType ?? ""] ?? data.demandType)}
        ${infoRow("Date de l'événement", data.dateEvenement)}
        ${infoRow("Date du rendez-vous", data.dateRdv)}
        ${infoRow("Ville", data.ville)}
        ${infoRow("Robe", data.robe)}
        ${infoRow("Soin", data.soin)}
        ${infoRow("Message", data.message)}
      </table>
    </div>

    <!-- Citation -->
    <div style="border-left:3px solid #c9a96e;padding:4px 0 4px 20px;margin-bottom:36px;">
      <p style="margin:0;font-size:14px;color:#5a4a3a;line-height:1.8;font-style:italic;">
        "Chaque femme mérite de se sentir belle et rayonnante lors de son grand jour."
      </p>
      <p style="margin:10px 0 0;font-size:12px;color:#8a6a3a;">— Sarra Chorfane</p>
    </div>

    <p style="font-size:14px;color:#5a4a3a;margin:0;line-height:1.8;">
      À très bientôt,<br/>
      <strong style="color:#1a0a00;font-size:16px;">Sarra Chorfane</strong>
    </p>
  `)
}

// ─── Email de notification admin ──────────────────────────────────────────────

function adminHtml(data: NewLead): string {
  const date = new Date().toLocaleDateString("fr-FR", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
    hour: "2-digit", minute: "2-digit",
  })

  return wrapper(`
    <p style="margin:0 0 6px;font-size:10px;letter-spacing:3px;text-transform:uppercase;color:#c9a96e;">
      Nouvelle demande reçue
    </p>
    <h2 style="margin:0 0 28px;font-size:24px;font-weight:400;color:#1a0a00;">
      Rendez-vous de <span style="color:#c9a96e;">${data.nom}</span>
    </h2>

    <!-- Coordonnées -->
    <div style="background:#fdf8f2;border:1px solid #e8d8b8;border-radius:8px;padding:28px;margin-bottom:20px;">
      <p style="margin:0 0 18px;font-size:10px;letter-spacing:3px;text-transform:uppercase;color:#c9a96e;">
        Coordonnées client
      </p>
      <table width="100%" cellpadding="0" cellspacing="0">
        ${infoRow("Nom", data.nom)}
        ${infoRow("Téléphone", data.telephone)}
        ${infoRow("Email", data.email)}
        ${infoRow("Contact préféré", CONTACT_LABELS[data.contactMethod ?? ""] ?? data.contactMethod)}
      </table>
    </div>

    <!-- Détails -->
    <div style="background:#fdf8f2;border:1px solid #e8d8b8;border-radius:8px;padding:28px;margin-bottom:28px;">
      <p style="margin:0 0 18px;font-size:10px;letter-spacing:3px;text-transform:uppercase;color:#c9a96e;">
        Détails de la demande
      </p>
      <table width="100%" cellpadding="0" cellspacing="0">
        ${infoRow("Prestation", DEMAND_LABELS[data.demandType ?? ""] ?? data.demandType)}
        ${infoRow("Robe", data.robe)}
        ${infoRow("Soin", data.soin)}
        ${infoRow("Date de l'événement", data.dateEvenement)}
        ${infoRow("Date du rendez-vous", data.dateRdv)}
        ${infoRow("Ville", data.ville)}
        ${infoRow("Message", data.message)}
      </table>
    </div>

    <p style="font-size:13px;color:#8a6a3a;margin:0;">
      Reçu le <strong style="color:#1a0a00;">${date}</strong>
    </p>
  `)
}

// ─── Fonction d'envoi ─────────────────────────────────────────────────────────

export async function sendConfirmationEmails(data: NewLead): Promise<void> {
  const promises: Promise<unknown>[] = []

  // Notification à l'admin
  promises.push(
    transporter.sendMail({
      from: `"Sarra Chorfane — Makeup Artist" <${env.ADMIN_EMAIL}>`,
      to: ADMIN_EMAIL,
      subject: `✨ Nouveau rendez-vous — ${data.nom} (${DEMAND_LABELS[data.demandType ?? ""] ?? "Demande"})`,
      html: adminHtml(data),
    })
  )

  // Confirmation au client (seulement s'il a un email)
  if (data.email) {
    promises.push(
      transporter.sendMail({
        from: `"Sarra Chorfane — Makeup Artist" <${env.ADMIN_EMAIL}>`,
        to: data.email,
        subject: "Confirmation de votre demande — Sarra Chorfane Makeup Artist",
        html: clientHtml(data),
      })
    )
  }

  await Promise.all(promises)
}
