import React from 'react';

export default function Arrow({ direction = 'diagonal' }) {
  return <span className="motion-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" focusable="false"><path d={direction === 'right' ? 'M4 12h15m-6-6 6 6-6 6' : 'M5 19 19 5M5 5h14v14'} /></svg></span>;
}
