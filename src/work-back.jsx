import React from 'react';
import './work-back.css';

export default function WorkBack({ path, wing }) {
  if (!path.startsWith('/work')) return null;
  const isIndex = ['/work', '/work/design', '/work/digital'].includes(path.replace(/\/$/, ''));
  const fallback = isIndex ? '/#work-gate' : wing ? `/work/${wing.toLowerCase()}` : '/work';
  const goBack = event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    try {
      if (document.referrer && new URL(document.referrer).origin === window.location.origin && window.history.length > 1) {
        event.preventDefault();
        window.history.back();
      }
    } catch { /* A direct visit uses the explicit fallback link. */ }
  };
  return <div className="work-return-bar"><a href={fallback} onClick={goBack}><span aria-hidden="true">←</span> Back</a></div>;
}
