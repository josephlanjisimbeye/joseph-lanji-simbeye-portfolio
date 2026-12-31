'use client';
import { FormEvent, useState } from 'react';

export default function ContactForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState('sending');
    try {
      const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>).toString();
      const res = await fetch('/__forms.html', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
      if (!res.ok) throw new Error();
      form.reset();
      setState('sent');
    } catch {
      setState('error');
    }
  }

  return (
    <form className="form" name="contact" onSubmit={send}>
      <input type="hidden" name="form-name" value="contact" />
      <p className="trap"><label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      <label>Your name<input name="name" required autoComplete="name" /></label>
      <label>Your email<input type="email" name="email" required autoComplete="email" /></label>
      <label className="full">Message<textarea name="message" rows={5} required /></label>
      <button className="btn full" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message'}</button>
      <p className="form-note full" role="status">
        {state === 'sent' && 'Message sent. Thank you.'}
        {state === 'error' && 'Your message was not sent. Please try again, or contact me on LinkedIn.'}
      </p>
    </form>
  );
}
