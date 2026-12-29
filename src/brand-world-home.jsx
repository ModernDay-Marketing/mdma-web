import React, { useEffect, useRef, useState } from 'react';
import SiteNavigation from './site-navigation';
import Arrow from './arrow';
import './brand-world-home.css';

const worlds = ['Spark', 'Connection', 'Rhythm', 'Perspective', 'Movement', 'Play'];
const exhibitions = [
  { name: 'EggBreak', practice: 'Design', idea: 'Identity, packaging, product and fleet.', href: '/work/egg-break' },
  { name: 'Sleeping Tiger', practice: 'Design', idea: 'Identity and packaging for a sleepwear brand.', href: '/work/sleeping-tiger' },
  { name: 'Malle', practice: 'Digital', idea: 'Campaign photography across golf and pickleball.', href: '/work/malle-social' },
  { name: 'DAT', practice: 'Digital', idea: 'Website, social media and motion for spatial technology.', href: '/work/dat-social' },
];

function PrintMark({ edition }) {
  return <svg viewBox="-50 -50 100 100" fill="currentColor" aria-hidden="true">
    {edition === 0 && Array.from({length:4},(_,i)=><rect key={i} x="-9" y="-47" width="18" height="94" transform={`rotate(${i*45})`} />)}
    {edition === 1 && [-1,1].flatMap(x=>[-1,1].map(y=><circle key={`${x}:${y}`} cx={x*20} cy={y*20} r="24" />))}
    {edition === 2 && Array.from({length:16},(_,i)=>((i%4+Math.floor(i/4))%2===0?<rect key={i} x={-46+i%4*23} y={-46+Math.floor(i/4)*23} width="23" height="23" />:null))}
    {edition === 3 && [10,21,32,43].map(r=><circle key={r} r={r} fill="none" stroke="currentColor" strokeWidth="7" />)}
    {edition === 4 && <g transform="rotate(-45)">{[0,1,2,3,4].map(i=><rect key={i} x={-45+i*19} y={-(22+Math.sin(i/4*Math.PI)*25)} width="12" height={44+Math.sin(i/4*Math.PI)*50} />)}</g>}
    {edition === 5 && [0,90,180,270].map(angle=><path key={angle} d="M4 4H47A43 43 0 0 1 4 47Z" transform={`rotate(${angle})`}/>)}
  </svg>;
}

function World({ wing, edition }) {
  const host = useRef(null);
  const controller = useRef(null);
  const latest = useRef(edition);
  const [fallbackTurn, setFallbackTurn] = useState(0);
  const fallbackPointer = useRef(null);
  const fallbackDragged = useRef(false);
  latest.current = edition;
  useEffect(() => {
    let cancelled = false;
    import('./brand-world-stage').then(({ mountWorld }) => {
      if (!cancelled) controller.current = mountWorld(host.current, wing, latest.current);
    }).catch(() => { /* The printed composition is the progressive fallback. */ });
    return () => { cancelled = true; controller.current?.dispose(); controller.current = null; };
  }, [wing]);
  useEffect(() => { controller.current?.remix(edition); }, [edition]);
  return <button className={`bw-stage bw-stage-${wing}`} type="button" ref={host}
    aria-label={`Explore the ${wing === 'design' ? 'Design brand world' : 'Digital content world'}`}
    aria-describedby="bw-play-help" data-edition={edition}
    onPointerDown={event => { if (!host.current?.dataset.ready) { fallbackPointer.current = event.clientX; fallbackDragged.current = false; } }}
    onPointerUp={event => { if (!host.current?.dataset.ready && fallbackPointer.current !== null && Math.abs(event.clientX-fallbackPointer.current)>8) { setFallbackTurn(value => value + (event.clientX-fallbackPointer.current)*.1); fallbackDragged.current=true; } fallbackPointer.current=null; }}
    onClick={() => { if (!host.current?.dataset.ready && !fallbackDragged.current) setFallbackTurn(value => value + 15); }}
    onKeyDown={event => { if (host.current?.dataset.ready) return; if (event.key==='Home') { event.preventDefault(); setFallbackTurn(0); } else if (event.key.startsWith('Arrow')) { event.preventDefault(); setFallbackTurn(value => value + (['ArrowLeft','ArrowUp'].includes(event.key)?-10:10)); } }}
    style={{'--fallback-turn': `${fallbackTurn}deg`}}>
    <span className="bw-print-fallback" aria-hidden="true">
      <i className="bw-print-sheet"><b>Good<br />things<br />ahead.</b><span><PrintMark edition={edition}/></span></i>
      <i className="bw-print-tile"><span><PrintMark edition={edition}/></span></i>
      <i className="bw-print-seal"><span><PrintMark edition={edition}/></span></i>
    </span>
  </button>;
}

export default function BrandWorldHome() {
  const [edition, setEdition] = useState(0);
  const [changed, setChanged] = useState(false);
  function remix() { setEdition(value => (value + 1) % worlds.length); setChanged(true); }
  return <div className="brand-world-home">
    <a className="bw-skip" href="#work-gate">Skip to the practices</a>
    <SiteNavigation />
    <main id="top">
      <section className="bw-opening" aria-labelledby="bw-headline">
        <h1 id="bw-headline">Business as <span>unusual.</span></h1>
        <div className="bw-gate-heading" id="work-gate">
          <h2>Choose an entrance.</h2>
          <button type="button" className="bw-remix" onClick={remix} aria-label="Remix both brand worlds">Remix</button>
        </div>
        <p className="bw-play-note">Drag to explore. Tap to turn.</p>
        <p className="bw-sr" id="bw-play-help">Drag to change perspective. Tap, Enter or Space turns the composition. Arrow keys adjust the view. Home resets it. Remix changes the graphic idea in both worlds.</p>
        <div className="bw-practices">
          {['design', 'digital'].map(wing => <article className={`bw-practice bw-${wing}`} key={wing}>
            <World wing={wing} edition={edition} />
            <div className="bw-practice-copy">
              <a href={`/work/${wing}`} className="bw-practice-title"><h3>{wing === 'design' ? 'Design' : 'Digital'}</h3></a>
              <div className="bw-practice-bottom"><div><p className="bw-promise"><span>{wing === 'design' ? 'Build the world.' : 'Move the market.'}</span></p><p className="bw-scope">{wing === 'design' ? 'Logos, identities and packaging.' : 'Social media, content and campaigns.'}</p></div><a className="bw-enter" href={`/work/${wing}`}>Enter {wing === 'design' ? 'Design' : 'Digital'}</a></div>
            </div>
          </article>)}
        </div>
        <div className="bw-gate-foot"><p>Two practices. Endless possibilities.</p></div>
        <p className="bw-sr" role="status">{changed ? `${worlds[edition]}. Brand world ${edition + 1} of 6.` : ''}</p>
      </section>

      <section className="bw-conviction" aria-labelledby="bw-conviction-title">
        <div className="bw-conviction-main"><h2 id="bw-conviction-title">Your business has a name. Give it a world.</h2>
          <div className="bw-conviction-copy"><p>A mark on a pack, a story in a feed, a feeling that stays. We build one recognisable world around your business and keep it moving.</p><a href="/services">Explore our services</a></div>
        </div>
      </section>

      <section className="bw-exhibitions" id="bw-exhibitions" aria-labelledby="bw-work-title">
        <div className="bw-work-head"><h2 id="bw-work-title">Made of{' '}Modern Day.</h2><p>Different businesses.{' '}Entirely their own worlds.</p></div>
        <div className="bw-projects">{exhibitions.map(project => <a key={project.href} href={project.href} className={`bw-project bw-project-${project.practice.toLowerCase()}`}>
          <span className="bw-project-practice">{project.practice}</span><div className="bw-project-name"><h3>{project.name}</h3><p>{project.idea}</p></div>
        </a>)}</div>
        <a className="bw-all-work" href="/work">Explore all the work</a>
      </section>

      <section className="bw-invitation" aria-labelledby="bw-invitation-title">
        <h2 id="bw-invitation-title"><a href="/contact">Bring your{' '}<span>ambition.</span></a></h2>
        <div className="bw-invitation-foot"><p>A new business, a new direction or a bigger place in the world.</p><a href="/contact">Start a conversation</a></div>
      </section>
    </main>
    <footer className="bw-footer">
      <div className="bw-footer-main"><a className="bw-footer-logo" href="/#top" aria-label="Modern Day home"><img src="/brand/modern-day-marketing-agency-transparent.png" width="2600" height="830" loading="lazy" alt="Modern Day Marketing Agency" /></a><a className="bw-about" href="/about">About Modern Day</a><nav aria-label="More from Modern Day"><a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/careers">Careers</a><a href="/contact">Contact</a></nav></div>
      <div className="bw-footer-bottom"><span>Hyderabad, India. Open to the world.</span><span>© {new Date().getFullYear()} Modern Day</span><a href="#top">Back to top</a></div>
    </footer>
  </div>;
}
