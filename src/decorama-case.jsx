import React, { useEffect, useRef, useState } from 'react';
import { stories, films } from './decorama-data';
import SiteNavigation from './site-navigation';
import WorkBack from './work-back';
import './decorama-case.css';

const base = '/decorama/';
const allFrames = Object.values(stories).flatMap(story => story.frames.map(frame => ({ ...frame, story: story.name })));
const frameIndex = frame => allFrames.findIndex(item => item.file === frame.file);

export function DecoramaHeader() {
  return <><SiteNavigation /><WorkBack path={window.location.pathname} wing="Digital" /><a className="wing-switch-tab wing-switch-design" href="/work/design"><span>Switch to Design</span><i>↔</i></a></>;
}

function Direction({ previous = false }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" style={previous ? { transform: 'rotate(180deg)' } : undefined}><path d="M4 12h15m-6-6 6 6-6 6" /></svg>;
}

function Artwork({ frame, open, eager = false, sizes = '(max-width: 620px) 90vw, 44vw' }) {
  return <button type="button" className="dcr-artwork" onClick={() => open(frameIndex(frame))} aria-label={`Enlarge artwork: ${frame.alt}`}>
    <img src={`${base}${frame.file}`} srcSet={`${base}${frame.file.replace('.webp', '-small.webp')} 720w, ${base}${frame.file} ${Math.min(frame.width, 1600)}w`} sizes={sizes} width={frame.width} height={frame.height} alt={frame.alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" />
    <span className="dcr-enlarge" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" /></svg></span>
  </button>;
}

function Carousel({ story, open, eager = false }) {
  const track = useRef(null);
  const [index, setIndex] = useState(0);
  const move = next => {
    const element = track.current;
    if (!element) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollTo({ left: Math.max(0, Math.min(story.frames.length - 1, next)) * element.clientWidth, behavior: reduced ? 'instant' : 'smooth' });
  };
  return <div className="dcr-carousel" role="region" aria-roledescription="carousel" aria-label={story.name}>
    <div className="dcr-carousel-track" ref={track} tabIndex={0} aria-label={`${story.name}. Use the left and right arrow keys to change frames.`} onScroll={event => {
      const element = event.currentTarget;
      setIndex(Math.round(element.scrollLeft / element.clientWidth));
    }} onKeyDown={event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      move(event.key === 'Home' ? 0 : event.key === 'End' ? story.frames.length - 1 : index + (event.key === 'ArrowLeft' ? -1 : 1));
    }}>
      {story.frames.map((frame, i) => <div className="dcr-carousel-slide" key={frame.file}><Artwork frame={frame} open={open} eager={eager && i === 0} /></div>)}
    </div>
    <div className="dcr-carousel-foot"><span>{story.name}</span><div className="dcr-directions"><span aria-live="polite">{index + 1} / {story.frames.length}</span><button type="button" onClick={() => move(index - 1)} disabled={index === 0} aria-label={`Previous ${story.name} frame`}><Direction previous /></button><button type="button" onClick={() => move(index + 1)} disabled={index === story.frames.length - 1} aria-label={`Next ${story.name} frame`}><Direction /></button></div></div>
  </div>;
}

function ArtworkRail({ story, open }) {
  const track = useRef(null);
  const [position, setPosition] = useState({ start: true, end: false });
  const move = direction => {
    const element = track.current;
    if (!element) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollBy({ left: direction * (element.firstElementChild.getBoundingClientRect().width + 18), behavior: reduced ? 'instant' : 'smooth' });
  };
  return <div className="dcr-rail" role="region" aria-label={story.name}>
    <div className="dcr-rail-actions"><div className="dcr-directions"><button type="button" disabled={position.start} onClick={() => move(-1)} aria-label={`Previous ${story.name} artwork`}><Direction previous /></button><button type="button" disabled={position.end} onClick={() => move(1)} aria-label={`Next ${story.name} artwork`}><Direction /></button></div></div>
    <div className="dcr-rail-track" ref={track} tabIndex={0} aria-label={`${story.name}. Scroll to explore the campaign.`} onKeyDown={event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1);
    }} onScroll={event => {
      const element = event.currentTarget;
      setPosition({ start: element.scrollLeft <= 2, end: element.scrollLeft + element.clientWidth >= element.scrollWidth - 2 });
    }}>
      {story.frames.map(frame => <div className="dcr-rail-frame" key={frame.file}><Artwork frame={frame} open={open} sizes="(max-width: 620px) 82vw, (max-width: 1024px) 44vw, 31vw" /></div>)}
    </div>
  </div>;
}

const detailStories = [
  { id: 'cane-laminate', label: 'Cane', title: 'Warmth in the weave.', copy: 'Soft daylight and close detail give cane a place in everyday living. The room makes the invitation. The next frame brings the surface closer.' },
  { id: 'texture-laminate', label: 'Texture', title: 'A different kind of depth.', copy: 'One dining room, three finishes. A consistent composition makes the changes in tone and texture easy to see.' },
  { id: 'architectural-louvres', label: 'Louvres', title: 'Rhythm, built into the room.', copy: 'Repeating lines carry the story from an open living space to the detail of the profile. Material and atmosphere stay connected.' }
];

function MaterialStudies({ open }) {
  const [selected, setSelected] = useState(0);
  const tabs = useRef([]);
  const story = detailStories[selected];
  const selectFromKey = event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? detailStories.length - 1 : (selected + (event.key === 'ArrowRight' ? 1 : -1) + detailStories.length) % detailStories.length;
    setSelected(next); tabs.current[next]?.focus();
  };
  return <section className="dcr-materials dcr-section" aria-labelledby="dcr-materials-title">
    <div className="dcr-materials-copy"><h2 id="dcr-materials-title">Look a little closer.</h2>
      <div className="dcr-material-tabs" role="tablist" aria-label="Material studies" onKeyDown={selectFromKey}>
        {detailStories.map((item, i) => <button ref={element => { tabs.current[i] = element; }} key={item.id} type="button" role="tab" id={`dcr-tab-${item.id}`} aria-controls="dcr-material-panel" aria-selected={selected === i} tabIndex={selected === i ? 0 : -1} onClick={() => setSelected(i)}>{item.label}</button>)}
      </div>
      <h3>{story.title}</h3><p>{story.copy}</p>
    </div>
    <div role="tabpanel" id="dcr-material-panel" aria-labelledby={`dcr-tab-${story.id}`}><Carousel key={story.id} story={stories[story.id]} open={open} /></div>
  </section>;
}

function Film({ film }) {
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  return <figure className="dcr-film">
    <div className="dcr-film-media">
      {playing ? <video src={`${base}${film.id}.mp4`} poster={`${base}${film.id}.webp`} width={film.width} height={film.height} controls autoPlay playsInline preload="metadata" aria-label={film.name} onError={() => setFailed(true)} onPlay={event => {
        document.querySelectorAll('.decorama-case video').forEach(video => { if (video !== event.currentTarget) video.pause(); });
      }} /> : <button type="button" className="dcr-film-play" aria-label={`Play film: ${film.name}`} onClick={() => setPlaying(true)}><img src={`${base}${film.id}.webp`} alt={film.alt} width={film.width} height={film.height} loading="lazy" /><span className="dcr-play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7z" /></svg>Play film</span></button>}
    </div>
    <figcaption><span>{film.name}</span><span>{film.duration}</span></figcaption>
    {failed && <p role="alert">The film could not load. <a href={`${base}${film.id}.mp4`}>Open the film</a>.</p>}
  </figure>;
}

function ArtworkViewer({ selected, setSelected, trigger }) {
  const dialog = useRef(null);
  const touch = useRef(null);
  const current = allFrames[selected ?? 0];
  const change = delta => setSelected(index => (index + delta + allFrames.length) % allFrames.length);
  useEffect(() => {
    const element = dialog.current;
    if (selected === null) { if (element.open) element.close(); return; }
    const previous = document.body.style.overflow;
    if (!element.open) element.showModal();
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [selected === null]);
  return <dialog ref={dialog} className="dcr-viewer" aria-label="Decorama artwork viewer" onClose={() => { setSelected(null); trigger.current?.focus({ preventScroll: true }); }} onClick={event => { if (event.target === dialog.current) setSelected(null); }} onKeyDown={event => {
    if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
      event.preventDefault();
      if (event.key === 'Home') setSelected(0);
      else if (event.key === 'End') setSelected(allFrames.length - 1);
      else change(event.key === 'ArrowRight' ? 1 : -1);
    }
  }}>
    {selected !== null && <div className="dcr-viewer-inner"><header><span>{current.story}</span><button type="button" aria-label="Close artwork viewer" onClick={() => setSelected(null)}>Close <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M5 19 19 5" /></svg></button></header>
      <div className="dcr-viewer-stage" onTouchStart={event => { touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }} onTouchEnd={event => {
        if (!touch.current) return;
        const x = event.changedTouches[0].clientX - touch.current.x;
        const y = event.changedTouches[0].clientY - touch.current.y;
        if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y)) change(x < 0 ? 1 : -1);
        touch.current = null;
      }}><img src={`${base}${current.file}`} alt={current.alt} width={current.width} height={current.height} /></div>
      <footer><button type="button" onClick={() => change(-1)} aria-label="Previous artwork"><Direction previous /><span>Previous</span></button><span aria-live="polite">{selected + 1} / {allFrames.length}</span><button type="button" onClick={() => change(1)} aria-label="Next artwork"><span>Next</span><Direction /></button></footer>
    </div>}
  </dialog>;
}

export default function DecoramaCase({ Header, Seo, PageFooter }) {
  const [selected, setSelected] = useState(null);
  const trigger = useRef(null);
  const open = index => { trigger.current = document.activeElement; setSelected(index); };
  return <>
    <Seo title="Decorama Social Campaigns | Modern Day" description="Selected social campaigns for Decorama by Modern Day. Interior finishes told through material pairings, tactile details, considered rooms and product films." path="/work/decorama-social" />
    <Header />
    <main className="decorama-case">
      <section className="dcr-hero">
        <div className="dcr-hero-copy"><span className="dcr-kicker">Decorama / Digital campaigns</span><h1>A feeling for living.</h1><p>Interior finishes become more than a sample. For Decorama, our campaigns connect the surface to the space, and the space to a feeling.</p><a href="#dcr-campaigns" className="dcr-link">Explore the campaigns</a></div>
        <div className="dcr-hero-art"><Carousel story={stories['stone-louvre']} open={open} eager /></div>
      </section>

      <section className="dcr-premise dcr-section"><h2>First, imagine the room.</h2><div><p>Decorama offers interior finishes and decorative products. The challenge is to make that range feel considered. A grain, a weave or a change of light becomes a reason to look closer.</p><p>We built social campaigns around that idea. Rooms lead the story. Material pairings, close details and films make the possibilities tangible.</p></div></section>

      <section className="dcr-moods dcr-section" id="dcr-campaigns"><header className="dcr-chapter-head"><h2>The details make the space.</h2><p>Quiet greys, deep bronze and warm light. A connected series shows how a finish changes the character of a room.</p></header><ArtworkRail story={stories['material-moods']} open={open} /></section>

      <section className="dcr-pairings dcr-section"><header className="dcr-chapter-head"><h2>Beautiful, together.</h2><p>Marble with the warmth of wood. Polished surfaces with the softness of rattan. Each story moves from a material pairing to a room it could become.</p></header><div className="dcr-pairing-grid"><Carousel story={stories['marble-wood']} open={open} /><Carousel story={stories['marble-rattan']} open={open} /></div></section>

      <MaterialStudies open={open} />

      <section className="dcr-kalamkari dcr-section"><header className="dcr-chapter-head"><h2>Pattern, with a sense of home.</h2><p>Kalamkari inspired finishes bring another voice to the collection. Pattern and colour become part of a lived in world, from a place to gather to a quiet corner.</p></header><ArtworkRail story={stories.kalamkari} open={open} /></section>

      <section className="dcr-films dcr-section"><header className="dcr-chapter-head"><h2>Give texture a little time.</h2><p>Films let the eye travel. A close view of the weave, a shift in perspective, a pattern carried into the room. The material gets a story of its own.</p></header><div className="dcr-film-grid">{films.map(film => <Film key={film.id} film={film} />)}</div></section>

      <section className="dcr-scope dcr-section"><div><h2>A considered presence.</h2><p>One visual point of view, carried across the collection.</p><a className="dcr-link" href="https://www.instagram.com/decorama_luxuryliving/" target="_blank" rel="noopener noreferrer">Decorama on Instagram</a></div><ul aria-label="Modern Day campaign scope"><li>Creative direction</li><li>Social campaigns</li><li>Carousel design</li><li>Product films</li></ul></section>
      <section className="dcr-close dcr-section"><div><h2>Make your brand felt.</h2><p>Let’s give your business a presence people want to spend time with.</p></div><div className="dcr-close-actions"><a className="dcr-primary" href="/contact">Start a conversation</a><a className="dcr-link" href="/work/digital">More Digital work</a></div></section>
    </main>
    <PageFooter />
    <ArtworkViewer selected={selected} setSelected={setSelected} trigger={trigger} />
  </>;
}
