/**
 * Sends a contact request to Gridjac Hub (app.gridjacarts.com) so it shows up under "Contatti".
 * Best effort: never throws and gives up after 5 seconds, so the contact form keeps working
 * even when the hub is down or not configured (HUB_LEADS_URL / HUB_LEADS_TOKEN unset).
 */
export async function sendLeadToHub(lead: {
  name: string;
  email?: string;
  phone?: string;
  company?: string;
  message?: string;
  source?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
}) {
  const url = process.env.HUB_LEADS_URL;
  const token = process.env.HUB_LEADS_TOKEN;
  if (!url || !token) return;
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(5000),
      cache: 'no-store',
    });
    if (!res.ok) console.error('[Hub] Lead not saved, status', res.status);
  } catch (error) {
    console.error('[Hub] Lead not saved:', (error as Error).message);
  }
}
