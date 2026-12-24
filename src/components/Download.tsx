import { useState, type FormEvent } from 'react';
import { app } from '../data/app';
import { Icon } from './Icon';
import { Modal } from './Modal';
import { submitLead } from '../lib/leadshub';

const DONE_KEY = 'dino_lead_ok';
function startDownload() {
  const a = document.createElement('a');
  a.href = app.download;
  a.download = `DINO-MODE-${app.version}.apk`;
  document.body.append(a);
  a.click();
  a.remove();
}

export function Download({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [notice, setNotice] = useState('');
  const label = compact ? 'Baixar APK' : 'Baixar para Android';
  const already = typeof localStorage !== 'undefined' && localStorage.getItem(DONE_KEY) === '1';
  if (already && !open) return <a className="button primary" href={app.download} download={`DINO-MODE-${app.version}.apk`}><Icon name="download" />{label}</a>;

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setStatus('loading'); setNotice('');
    try {
      await submitLead('dino-download', 'site-dino-mode', {
        name: data.name?.trim() || '', phone: data.phone?.trim() || '', email: data.email?.trim() || '',
        website: data.website || '', app_version: app.version,
      });
      try { localStorage.setItem(DONE_KEY, '1'); } catch { /* segue sem persistir */ }
      setStatus('success');
      setNotice('Recebido! O download do APK vai começar agora.');
      startDownload();
    } catch {
      setStatus('error');
      setNotice('Não conseguimos registrar seus dados agora, então o download ainda não foi liberado. Confira a conexão e tente novamente — seus dados continuam preenchidos.');
    }
  }

  return <>
    <button type="button" className="button primary" onClick={() => setOpen(true)}><Icon name="download" />{label}</button>
    {open && <Modal title="Baixar o DINO MODE" onClose={() => setOpen(false)}>
      <p>Deixe seu nome, telefone e e-mail para liberar o APK {app.version} e receber avisos dos testes. Sem spam.</p>
      <form className="feedback-form gate-form" onSubmit={submit} aria-busy={status === 'loading'}>
        <label htmlFor="gate-name">Nome *</label>
        <input id="gate-name" name="name" autoComplete="name" required minLength={2} placeholder="Seu nome" />
        <label htmlFor="gate-phone">Telefone / WhatsApp *</label>
        <input id="gate-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required minLength={10} placeholder="(31) 99999-9999" />
        <label htmlFor="gate-email">E-mail *</label>
        <input id="gate-email" name="email" type="email" autoComplete="email" required placeholder="voce@email.com" />
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
        {status === 'success'
          ? <a className="button primary" href={app.download} download={`DINO-MODE-${app.version}.apk`}><Icon name="download" />Baixar APK agora</a>
          : <button className="button primary" type="submit" disabled={status === 'loading'}><Icon name="download" />{status === 'loading' ? 'Registrando…' : status === 'error' ? 'Tentar novamente e baixar' : 'Liberar download'}</button>}
        <p role={status === 'error' ? 'alert' : 'status'} className={status === 'error' ? 'field-error' : 'success-text'}>{notice}</p>
      </form>
    </Modal>}
  </>;
}
