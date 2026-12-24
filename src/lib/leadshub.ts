// LeadsHub (Marketing Core) — token público de formulário, mesmo padrão dos demais sites.
const ENDPOINT = 'https://leadshub.marketingcore.com.br/api/leads/ingest';
const FORM_TOKEN = '405d4f86eaff7a757ebfb9eba978cf66b88bd4c6';
export async function submitLead(formName: string, source: string, fields: Record<string, string>): Promise<void> {
  const params = new URLSearchParams(location.search);
  const payload = {
    form_name: formName,
    source,
    form_token: FORM_TOKEN,
    fields: { ...fields, website: fields.website || '' },
    page_url: location.href,
    tracking: { utm_source: params.get('utm_source') || '', utm_medium: params.get('utm_medium') || '', utm_campaign: params.get('utm_campaign') || '', utm_term: params.get('utm_term') || '', utm_content: params.get('utm_content') || '' },
    wrdab_website: fields.website || '',
    wrdab_elapsed_ms: String(Math.max(1000, Math.round(performance.now()))),
  };
  const response = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || result.success !== true) throw new Error(result.error || `LeadsHub ${response.status}`);
}
