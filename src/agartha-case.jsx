import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import content from './agartha-content.json';
import { publicAssetUrl } from './supabase';
import SiteNavigation from './site-navigation';
import WorkBack from './work-back';
import './agartha-case.css';

const stories = Object.fromEntries(content.stories.map(story => [story.id, story]));
const openingArtwork = stories['closer-to-nature'].frames[3];
const motion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';

export function AgarthaHeader() {
  const [menu, setMenu] = useState(null);
  useEffect(() => { setMenu(document.getElementById('studio-navigation')); }, []);
  return <><SiteNavigation back={<WorkBack path="/work/agartha-social" wing="Digital" />} />
    <a className="ag-practice-switch" href="/work/design">Switch to Design <span aria-hidden="true">↔</span></a>
    {menu && createPortal(<a className="ag-menu-switch" href="/work/design">Switch to Design</a>, menu)}
  </>;
}

function Direction({ previous = false }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" style={previous ? { transform: 'rotate(180deg)' } : undefined}><path d="M4 12h15m-6-6 6 6-6 6" /></svg>;
}

function Artwork({ index, gallery, open, eager = false }) {
  const original = content.gallery[index];
  const frame = gallery[index] || original;
  if (frame.removed) return null;
  const path = publicAssetUrl(frame.path, original.path);
  const useResponsive = path === original.path;
  return <div className="ag-artwork">
    <img data-cms-image={index} src={path} srcSet={useResponsive ? `${path.replace('.webp', '-small.webp')} ${original.smallWidth}w, ${path} ${original.width}w` : undefined} sizes="(max-width: 620px) calc(100vw - 44px), (max-width: 900px) 46vw, 40vw" width={original.width} height={original.height} alt={frame.alt || original.alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" />
    <button type="button" className="ag-enlarge" onClick={() => open(index)} aria-label={`Enlarge artwork: ${frame.alt || original.alt}`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" /></svg></button>
  </div>;
}

function Carousel({ story, gallery, open }) {
  const track = useRef(null);
  const [selected, setSelected] = useState(0);
  const frames = story.frames.filter(index => !gallery[index]?.removed);
  const move = next => {
    const element = track.current;
    if (!element) return;
    element.scrollTo({ left: Math.max(0, Math.min(frames.length - 1, next)) * element.clientWidth, behavior: motion() });
  };
  if (!frames.length) return null;
  return <figure className="ag-carousel" role="region" aria-roledescription="carousel" aria-label={story.name}>
    <div className="ag-track" ref={track} tabIndex={0} aria-label={`${story.name} Use the arrow keys to browse.`} onScroll={event => {
      const element = event.currentTarget;
      setSelected(Math.max(0, Math.min(frames.length - 1, Math.round(element.scrollLeft / element.clientWidth))));
    }} onKeyDown={event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      move(event.key === 'Home' ? 0 : event.key === 'End' ? frames.length - 1 : selected + (event.key === 'ArrowLeft' ? -1 : 1));
    }}>
      {frames.map(index => <div className="ag-frame" key={index}><Artwork index={index} gallery={gallery} open={open} /></div>)}
    </div>
    <figcaption><span>{story.name}</span><div className="ag-directions"><span aria-live="polite">{selected + 1} / {frames.length}</span><button type="button" disabled={selected === 0} aria-label={`Previous frame: ${story.name}`} onClick={() => move(selected - 1)}><Direction previous /></button><button type="button" disabled={selected === frames.length - 1} aria-label={`Next frame: ${story.name}`} onClick={() => move(selected + 1)}><Direction /></button></div></figcaption>
  </figure>;
}

function Film({ film }) {
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const video = useRef(null);
  useEffect(() => {
    if (!playing || !video.current) return undefined;
    const observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) video.current?.pause(); });
    observer.observe(video.current);
    return () => observer.disconnect();
  }, [playing]);
  return <figure className="ag-film">
    <div className="ag-film-stage">
      {playing ? <video ref={video} src={`/agartha/${film.id}.mp4`} poster={`/agartha/${film.poster}`} width={film.width} height={film.height} controls autoPlay playsInline preload="metadata" aria-label={film.name} onError={() => setFailed(true)} onPlay={event => {
        document.querySelectorAll('.agartha-exhibition video').forEach(other => { if (other !== event.currentTarget) other.pause(); });
      }} /> : <button type="button" className="ag-film-poster" onClick={() => setPlaying(true)} aria-label={`Play film: ${film.name}`}>
        <img src={`/agartha/${film.poster}`} width={film.posterWidth} height={film.posterHeight} alt={film.alt} loading="lazy" decoding="async" />
        <span className="ag-play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7z" /></svg>Play film</span>
      </button>}
    </div>
    <figcaption><span>{film.name}</span><span>{film.duration}</span></figcaption>
    {failed && <p role="alert">The film could not load. <a href={`/agartha/${film.id}.mp4`}>Open the film</a>.</p>}
  </figure>;
}

function ArtworkViewer({ selected, setSelected, gallery, trigger }) {
  const dialog = useRef(null);
  const touch = useRef(null);
  const active = selected !== null;
  const frame = gallery[selected ?? 0] || content.gallery[selected ?? 0];
  const original = content.gallery[selected ?? 0];
  const indices = content.gallery.map((_, index) => index).filter(index => !gallery[index]?.removed);
  const change = delta => setSelected(value => indices[(indices.indexOf(value) + delta + indices.length) % indices.length]);
  useEffect(() => {
    if (!active) return undefined;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.current.showModal();
    return () => {
      dialog.current?.close();
      document.body.style.overflow = overflow;
      trigger.current?.focus();
    };
  }, [active, trigger]);
  return <dialog ref={dialog} className="ag-viewer" aria-label="Agartha artwork viewer" onClose={() => setSelected(null)} onKeyDown={event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); change(event.key === 'ArrowLeft' ? -1 : 1); }
  }}>
    {active && <div className="ag-viewer-inner">
      <header><span>Agartha</span><button type="button" autoFocus onClick={() => setSelected(null)}>Close <span aria-hidden="true">×</span></button></header>
      <div className="ag-viewer-stage" onTouchStart={event => { touch.current = { x: event.changedTouches[0].clientX, y: event.changedTouches[0].clientY }; }} onTouchEnd={event => {
        if (!touch.current) return;
        const dx = event.changedTouches[0].clientX - touch.current.x, dy = event.changedTouches[0].clientY - touch.current.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) change(dx < 0 ? 1 : -1);
        touch.current = null;
      }}><img src={publicAssetUrl(frame.path, original.path)} width={original.width} height={original.height} alt={frame.alt || original.alt} /></div>
      <footer><span aria-live="polite">{indices.indexOf(selected) + 1} / {indices.length}</span><div className="ag-directions"><button type="button" aria-label="Previous artwork" onClick={() => change(-1)}><Direction previous /></button><button type="button" aria-label="Next artwork" onClick={() => change(1)}><Direction /></button></div></footer>
    </div>}
  </dialog>;
}

export default function AgarthaCase({ record, gallery = content.gallery, Seo, PageFooter }) {
  const [selected, setSelected] = useState(null);
  const trigger = useRef(null);
  const open = index => { trigger.current = document.activeElement; setSelected(index); };
  useEffect(() => {
    const pause = () => { if (document.hidden) document.querySelectorAll('.agartha-exhibition video').forEach(video => video.pause()); };
    document.addEventListener('visibilitychange', pause);
    return () => document.removeEventListener('visibilitychange', pause);
  }, []);
  const carousel = id => <Carousel story={stories[id]} gallery={gallery} open={open} />;
  return <>
    <Seo title="Agartha | Social Storytelling | Modern Day" description="Modern Day’s social storytelling for Agartha. Material stories, outdoor rituals, thoughtful site visit guides and community films for an earth home community near Hyderabad." path="/work/agartha-social" />
    <AgarthaHeader />
    <main className="agartha-exhibition">
      <section className="ag-opening">
        <div className="ag-opening-copy"><span className="ag-project" data-cms-field="title">{record.title}</span><h1 data-cms-field="brief_title">{record.brief_title}</h1><p data-cms-field="summary">{record.summary}</p><span className="ag-credit">Social media and content by Modern Day</span></div>
        {!gallery[openingArtwork]?.removed && <figure><Artwork index={openingArtwork} gallery={gallery} open={open} eager /></figure>}
      </section>

      <section className="ag-section ag-mandate">
        <div className="ag-story-copy"><h2>Make a different way of living feel real.</h2><div data-cms-field="brief_body">{record.brief_body.split(/\n\n+/).filter(Boolean).map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div></div>
        {!gallery[content.singles['land-unbuilt']]?.removed && <figure><Artwork index={content.singles['land-unbuilt']} gallery={gallery} open={open} /></figure>}
      </section>

      <section className="ag-section ag-materials">
        <div className="ag-story-copy"><h2 data-cms-field="overview_title">{record.overview_title}</h2><p data-cms-field="overview_body">{record.overview_body}</p></div>
        {carousel('materials')}
      </section>

      <section className="ag-section ag-living">
        <header className="ag-chapter-head"><h2>Amenities become everyday rituals.</h2><p>A gym opens to the garden. Birds and changing seasons become part of the day. The content gives people a life to imagine beyond a list of features.</p></header>
        <div className="ag-pair">{carousel('outdoor-gym')}{carousel('weekend-address')}</div>
      </section>

      <section className="ag-section ag-choosing">
        <header className="ag-chapter-head"><h2>Help people notice what matters.</h2><p>Light, the approach and the space left outdoors turn a site visit into a useful story. The invitation grows from the idea, with clear prompts to walk the land and look closely.</p></header>
        <div className="ag-pair">{carousel('before-you-choose')}{carousel('closer-to-nature')}</div>
      </section>

      <section className="ag-section ag-editorial">
        <header className="ag-chapter-head"><h2>One world. More than one story.</h2><p>Construction knowledge and quieter pleasures belong in the same conversation. Earth textures, warm light and a considered editorial voice connect the educational stories to the feeling of the place.</p></header>
        <div className="ag-pair">{carousel('earth-intelligence')}{carousel('reason-to-pause')}</div>
      </section>

      <section className="ag-section ag-motion">
        <header className="ag-chapter-head"><h2>Let the place set the pace.</h2><p>Close observations make the landscape intimate. Aerial views and graphic comparisons make its scale understandable. Each film gives the place a different way to be seen.</p></header>
        <div className="ag-film-grid">{content.films.slice(0, 3).map(film => <Film film={film} key={film.id} />)}</div>
      </section>

      <section className="ag-section ag-people">
        <header className="ag-chapter-head"><h2>A place becomes real through people.</h2><p>Leaves become prints. Children explore. People gather around a shared activity. Workshop films bring lived moments into the story, before the invitation returns to the land itself.</p></header>
        <div className="ag-film-grid">{content.films.slice(3).map(film => <Film film={film} key={film.id} />)}</div>
      </section>

      <section className="ag-section ag-scope">
        <div><h2>A point of view, kept alive.</h2><p>Material, ritual, understanding and invitation give each post a purpose. Together, the work gives Agartha a recognisable presence across creatives, carousels and films.</p><a className="ag-text-link" href="https://www.instagram.com/agartha_by_modcon/" target="_blank" rel="noreferrer">Visit Agartha on Instagram</a></div>
        <div><h3>Our scope</h3><ul data-cms-field="scope">{record.scope.map(item => <li key={item}>{item}</li>)}</ul></div>
      </section>

      <section className="ag-section ag-close"><div><h2>Give your ambition a presence.</h2><p>Start with what makes the business worth noticing.</p></div><div className="ag-close-actions"><a className="ag-primary" href="/contact">Start a conversation</a><a className="ag-text-link" href="/work/digital">More Digital work</a></div></section>
      <ArtworkViewer selected={selected} setSelected={setSelected} gallery={gallery} trigger={trigger} />
    </main>
    <PageFooter />
  </>;
}
