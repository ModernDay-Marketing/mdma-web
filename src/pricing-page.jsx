import React, { useEffect, useRef, useState } from 'react';
import './pricing-page.css';

const decode = value => Uint8Array.from(atob(value), char => char.charCodeAt(0));

export default function PricingPage({ Seo }) {
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const content = useRef(null);
  const cleanup = useRef(null);
  useEffect(() => {
    let robots = document.querySelector('meta[name="robots"]');
    const created = !robots;
    const previous = robots?.content;
    if (!robots) { robots = document.createElement('meta'); robots.name = 'robots'; document.head.appendChild(robots); }
    robots.content = 'noindex, nofollow, noarchive';
    return () => { cleanup.current?.(); if (created) robots.remove(); else robots.content = previous; };
  }, []);

  async function unlock(event) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError('');
    let url;
    try {
      const response = await fetch('/pricing.encrypted.json', {cache:'no-store'});
      if (!response.ok) throw new Error('load');
      const payload = await response.json();
      const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
      const key = await crypto.subtle.deriveKey({name:'PBKDF2', salt:decode(payload.salt), iterations:payload.iterations, hash:'SHA-256'}, material, {name:'AES-GCM', length:256}, false, ['decrypt']);
      let source;
      try { source = await crypto.subtle.decrypt({name:'AES-GCM', iv:decode(payload.iv)}, key, decode(payload.ciphertext)); }
      catch { setError('That password is not correct. Please try again.'); return; }
      url = URL.createObjectURL(new Blob([source], {type:'text/javascript'}));
      const page = await import(/* @vite-ignore */ url);
      cleanup.current = page.mount(content.current);
      setPassword('');
      setUnlocked(true);
      window.scrollTo(0, 0);
      content.current.focus();
    } catch { setError('We could not open the guide. Please try again.'); }
    finally { if (url) URL.revokeObjectURL(url); setBusy(false); }
  }

  return <>
    <Seo title="Private fee guide | Modern Day" description="Enter your shared password to view the Modern Day fee guide." path="/pricing" />
    {!unlocked && <div className="fees-page fees-access">
      <header className="fees-header">
        <a href="/" aria-label="Modern Day home"><img src="/brand/modern-day-marketing-agency-transparent.png" width="2600" height="830" alt="Modern Day Marketing Agency" /></a>
        <span>Pricing</span><a href="/contact">Start a conversation <span aria-hidden="true">↗</span></a>
      </header>
      <main className="fees-access-main">
        <p className="fees-access-label">By invitation</p>
        <h1>A closer look<br />at working together.</h1>
        <p>Enter the password we shared with you to explore our fees and scope.</p>
        <form onSubmit={unlock}>
          <label htmlFor="pricing-password">Password</label>
          <input id="pricing-password" type="password" autoComplete="current-password" required value={password} onChange={event => setPassword(event.target.value)} aria-invalid={Boolean(error)} aria-describedby={error ? 'pricing-error' : undefined} />
          <button type="submit" disabled={busy}>{busy ? 'Opening guide…' : 'View fee guide'} <span aria-hidden="true">↗</span></button>
          <p id="pricing-error" role="alert">{error}</p>
        </form>
        <a href="/contact">Need access? Start a conversation <span aria-hidden="true">↗</span></a>
      </main>
    </div>}
    <div ref={content} tabIndex={-1} aria-label="Fee guide" />
  </>;
}
