import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { prisma } from '@/lib/prisma'; // Ensure you have this import correctly set up for your project structure
import { sendLeadToHub } from '@/lib/hub';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  let settings;
  try {
    console.log('[ContactAPI] Received POST request');
    const body = await request.json();
    console.log('[ContactAPI] Request body:', body);

    // Fetch SMTP settings from DB (handle schema mismatch)
    try {
      settings = await prisma.siteSettings.findFirst({
        where: { id: "main" }
      });
    } catch (dbError) {
      console.warn('[ContactAPI] Database schema mismatch or missing settings, falling back to env vars:', (dbError as Error).message);
      // settings remains undefined, logic below handles fallbacks
    }

    const smtpHost = settings?.smtpHost || process.env.SMTP_HOST || 'smtp.gmail.com';
    const smtpPort = parseInt(settings?.smtpPort || process.env.SMTP_PORT || '465');
    const smtpUser = settings?.smtpUser || process.env.SMTP_USER;
    const smtpPass = settings?.smtpPassword || process.env.SMTP_PASS;

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
      connectionTimeout: 30000,
      socketTimeout: 30000,
      logger: true,
      debug: true,
    });

    const { name, email, phone, package: selectedPackage, message, subject, source, website, revenue, confirm_email, autoReply, utm_source, utm_medium, utm_campaign } = body;
    const hasUtm = Boolean(utm_source || utm_medium || utm_campaign);

    // Honeypot check
    if (confirm_email) {
      console.warn('[ContactAPI] Bot detected (honeypot filled)');
      // Return success to fool the bot, but don't send anything
      return NextResponse.json({
        success: true,
        message: 'Email inviata con successo',
      });
    }

    // Validate required fields (phone is optional: several landing pages collect it as such)
    if (!name || !email) {
      console.error('[ContactAPI] Validation failed - missing required fields');
      return NextResponse.json(
        { error: 'Nome ed email sono obbligatori' },
        { status: 400 }
      );
    }

    console.log('[ContactAPI] Validation passed, preparing to send email');

    // Save the request in Gridjac Hub first, so it is not lost even if the email fails
    const extra = [
      website && `Sito web: ${website}`,
      revenue && `Fatturato: ${revenue}`,
      selectedPackage && `Pacchetto: ${selectedPackage}`,
    ].filter(Boolean);
    await sendLeadToHub({
      name,
      email,
      phone,
      message: [message, extra.length ? extra.join('\n') : null].filter(Boolean).join('\n\n') || undefined,
      source: source || 'Modulo contatti',
      utm_source,
      utm_medium,
      utm_campaign,
    });

    // Email HTML template
    const emailHTML = `
<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
  <table role="presentation" style="width: 100%; border-collapse: collapse;">
    <tr>
      <td align="center" style="padding: 40px 0;">
        <table role="presentation" style="width: 600px; max-width: 100%; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%); padding: 40px 30px; text-align: center;">
              <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: bold;">Nuova Richiesta di Contatto</h1>
              <p style="margin: 10px 0 0; color: #ffffff; font-size: 16px; opacity: 0.9;">${source === 'offerta-dicembre' ? 'Offerta Dicembre 2025' : (source === 'offer-page-funnel' ? 'Funnel Offerta' : (source === 'corsi-ai-roma' ? 'Corsi AI Roma - Landing' : (source === 'ai-studi-ticino' ? 'AI Studi Professionali Ticino - Landing' : (source === 'ai-studi-legali-italia' ? 'AI Studi Legali Italia - Landing' : 'Modulo Contatti'))))}</p>
            </td>
          </tr>

          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <h2 style="margin: 0 0 20px; color: #1f2937; font-size: 20px; font-weight: bold;">Dettagli Richiedente</h2>

              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 10px 0; color: #6b7280; font-size: 14px; font-weight: bold; width: 150px;">Nome:</td>
                  <td style="padding: 10px 0; color: #1f2937; font-size: 14px;">${name}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; color: #6b7280; font-size: 14px; font-weight: bold;">Email:</td>
                  <td style="padding: 10px 0;"><a href="mailto:${email}" style="color: #6366f1; text-decoration: none;">${email}</a></td>
                </tr>
                ${phone ? `
                <tr>
                  <td style="padding: 10px 0; color: #6b7280; font-size: 14px; font-weight: bold;">Telefono:</td>
                  <td style="padding: 10px 0;"><a href="tel:${phone}" style="color: #6366f1; text-decoration: none;">${phone}</a></td>
                </tr>
                ` : ''}
                ${website ? `
                <tr>
                  <td style="padding: 10px 0; color: #6b7280; font-size: 14px; font-weight: bold;">Sito Web:</td>
                  <td style="padding: 10px 0;"><a href="${website}" target="_blank" style="color: #6366f1; text-decoration: none;">${website}</a></td>
                </tr>
                ` : ''}
                ${revenue ? `
                <tr>
                  <td style="padding: 10px 0; color: #6b7280; font-size: 14px; font-weight: bold;">Fatturato:</td>
                  <td style="padding: 10px 0; color: #1f2937; font-size: 14px;">${revenue}</td>
                </tr>
                ` : ''}
                ${selectedPackage ? `
                <tr>
                  <td style="padding: 10px 0; color: #6b7280; font-size: 14px; font-weight: bold;">Pacchetto:</td>
                  <td style="padding: 10px 0; color: #1f2937; font-size: 14px;"><strong>${selectedPackage}</strong></td>
                </tr>
                ` : ''}
                ${hasUtm ? `
                <tr>
                  <td style="padding: 10px 0; color: #6b7280; font-size: 14px; font-weight: bold;">Tracking UTM:</td>
                  <td style="padding: 10px 0; color: #1f2937; font-size: 14px;">source=${utm_source || '-'} &middot; medium=${utm_medium || '-'} &middot; campaign=${utm_campaign || '-'}</td>
                </tr>
                ` : ''}
              </table>

              ${message ? `
              <div style="margin-top: 30px;">
                <h3 style="margin: 0 0 10px; color: #1f2937; font-size: 16px; font-weight: bold;">Messaggio:</h3>
                <div style="background-color: #f9fafb; padding: 20px; border-radius: 6px; border-left: 4px solid #6366f1;">
                  <p style="margin: 0; color: #4b5563; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${message}</p>
                </div>
              </div>
              ` : ''}

              <div style="margin-top: 30px; padding: 20px; background-color: #fef3c7; border-radius: 6px; border-left: 4px solid #f59e0b;">
                <p style="margin: 0; color: #92400e; font-size: 14px;">
                  <strong>⚡ Azione richiesta:</strong> Rispondi al cliente entro 24 ore per massimizzare la conversione.
                </p>
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #f9fafb; padding: 20px 30px; text-align: center; border-top: 1px solid #e5e7eb;">
              <p style="margin: 0; color: #6b7280; font-size: 12px;">
                Richiesta ricevuta il ${new Date().toLocaleString('it-IT')}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `;

    // Plain text version
    const emailText = `
Nuova Richiesta di Contatto - ${source === 'offerta-dicembre' ? 'Offerta Dicembre 2025' : (source === 'offer-page-funnel' ? 'Funnel Offerta' : (source === 'corsi-ai-roma' ? 'Corsi AI Roma - Landing' : (source === 'ai-studi-ticino' ? 'AI Studi Professionali Ticino - Landing' : (source === 'ai-studi-legali-italia' ? 'AI Studi Legali Italia - Landing' : 'Modulo Contatti'))))}

DETTAGLI RICHIEDENTE:
Nome: ${name}
Email: ${email}
${phone ? `Telefono: ${phone}` : ''}
${website ? `Sito Web: ${website}` : ''}
${revenue ? `Fatturato: ${revenue}` : ''}
${selectedPackage ? `Pacchetto: ${selectedPackage}` : ''}
${hasUtm ? `Tracking UTM: source=${utm_source || '-'} · medium=${utm_medium || '-'} · campaign=${utm_campaign || '-'}` : ''}

${message ? `MESSAGGIO:\n${message}` : ''}

---
Richiesta ricevuta il ${new Date().toLocaleString('it-IT')}
    `;

    // Send email to robert.gridjac@gridjacarts.com
    console.log('[ContactAPI] Attempting to send email to robert.gridjac@gridjacarts.com');
    // ... rest of the code is unchanged ...
    console.log('[ContactAPI] SMTP Config:', {
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      user: process.env.SMTP_USER,
      hasPass: !!process.env.SMTP_PASS,
    });

    await transporter.sendMail({
      from: `"Gridjac Arts - Richieste Clienti" <${process.env.SMTP_USER}>`,
      to: 'robert.gridjac@gridjacarts.com',
      replyTo: email,
      subject: subject || `Nuova richiesta da ${name}${selectedPackage ? ` - ${selectedPackage}` : ''}`,
      text: emailText,
      html: emailHTML,
    });

    console.log('[ContactAPI] Email sent successfully');

    // Optional autoresponder confirmation to the submitter (best-effort, never blocks the response)
    if (autoReply?.subject && autoReply?.text) {
      try {
        await transporter.sendMail({
          from: `"Gridjac Arts" <${process.env.SMTP_USER}>`,
          to: email,
          subject: autoReply.subject,
          text: autoReply.text,
          html: autoReply.html,
        });
        console.log('[ContactAPI] Autoreply sent to submitter');
      } catch (autoReplyError) {
        console.error('[ContactAPI] Failed to send autoreply:', autoReplyError);
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Email inviata con successo',
    });
  } catch (error) {
    console.error('[ContactAPI] Error sending contact email:', error);
    const usedHost = settings?.smtpHost || process.env.SMTP_HOST || 'smtp.gmail.com (default)';
    const usedPort = parseInt(settings?.smtpPort || process.env.SMTP_PORT || '465');
    return NextResponse.json(
      { error: `Errore [${usedHost}:${usedPort}]: ${(error as Error).message}` },
      { status: 500 }
    );
  }
}
