import React, { useEffect, useRef, useState } from 'react';
import { vilasaStories, vilasaFilms } from './vilasa-data';
import SiteNavigation from './site-navigation';
import WorkBack from './work-back';
import './vilasa-case.css';

const base = '/vilasa/';
const frames = vilasaStories.flatMap(story => story.frames.map(frame => ({ ...frame, story: story.name })));
const stories = Object.fromEntries(vilasaStories.map(story => [story.id, story]));
const indexOf = frame => frames.findIndex(item => item.file === frame.file);
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function VilasaHeader() {
  return <><SiteNavigation /><div className="vl-work-bar"><WorkBack path={window.location.pathname} wing="Digital" /><a className="vl-wing-switch" href="/work/design">Switch to Design <span aria-hidden="true">↔</span></a></div></>;
}

function Direction({ previous = false }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" style={previous ? { transform: 'rotate(180deg)' } : undefined}><path d="M4 12h15m-6-6 6 6-6 6" /></svg>;
}

function Artwork({ frame, open, eager = false, sizes = '(max-width: 620px) 88vw, 44vw' }) {
  return <button className="vl-artwork" type="button" onClick={() => open(indexOf(frame))} aria-label={`Enlarge artwork: ${frame.alt}`}>
    <img src={`${base}${frame.file}`} srcSet={`${base}${frame.file.replace('.webp', '-small.webp')} ${frame.smallWidth}w, ${base}${frame.file} ${frame.width}w`} sizes={sizes} width={frame.width} height={frame.height} alt={frame.alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" />
    <span className="vl-enlarge" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" /></svg></span>
  </button>;
}

function OpeningGallery({ open }) {
  const track = useRef(null);
  const [position, setPosition] = useState(0);
  const move = next => {
    const element = track.current;
    const item = element?.children[Math.max(0, Math.min(2, next))];
    if (!item) return;
    element.scrollTo({ left: item.offsetLeft - element.firstElementChild.offsetLeft, behavior: reducedMotion() ? 'instant' : 'smooth' });
  };
  return <div className="vl-opening-gallery" role="region" aria-label="Selected Vilasa creative stories">
    <div className="vl-opening-track" ref={track} tabIndex={0} aria-label="Three creative stories. Use the left and right arrow keys to browse." onScroll={event => {
      const element = event.currentTarget;
      const width = element.children[1].offsetLeft - element.children[0].offsetLeft;
      setPosition(Math.max(0, Math.min(2, Math.round(element.scrollLeft / width))));
    }} onKeyDown={event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault(); move(event.key === 'Home' ? 0 : event.key === 'End' ? 2 : position + (event.key === 'ArrowRight' ? 1 : -1));
    }}>
      {vilasaStories.slice(0, 3).map((story, i) => <figure className="vl-opening-piece" key={story.id}>
        <Artwork frame={story.frames[0]} open={open} eager={i === 0} sizes="(max-width: 620px) 82vw, 30vw" />
        <figcaption><span>{story.name}</span><button type="button" onClick={() => open(indexOf(story.frames[0]))}>View {story.frames.length} frames</button></figcaption>
      </figure>)}
    </div>
    <div className="vl-opening-directions vl-directions"><span aria-live="polite">{position + 1} / 3</span><button type="button" disabled={position === 0} aria-label="Previous creative story" onClick={() => move(position - 1)}><Direction previous /></button><button type="button" disabled={position === 2} aria-label="Next creative story" onClick={() => move(position + 1)}><Direction /></button></div>
  </div>;
}

function Carousel({ story, open }) {
  const track = useRef(null);
  const [selected, setSelected] = useState(0);
  const move = index => {
    const element = track.current;
    if (!element) return;
    element.scrollTo({ left: Math.max(0, Math.min(story.frames.length - 1, index)) * element.clientWidth, behavior: reducedMotion() ? 'instant' : 'smooth' });
  };
  return <div className="vl-carousel" role="region" aria-roledescription="carousel" aria-label={story.name}>
    <div className="vl-carousel-track" ref={track} tabIndex={0} aria-label={`${story.name}. Use the left and right arrow keys to change frames.`} onScroll={event => {
      const element = event.currentTarget;
      setSelected(Math.round(element.scrollLeft / element.clientWidth));
    }} onKeyDown={event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault(); move(event.key === 'Home' ? 0 : event.key === 'End' ? story.frames.length - 1 : selected + (event.key === 'ArrowLeft' ? -1 : 1));
    }}>
      {story.frames.map(frame => <div className="vl-carousel-frame" key={frame.file}><Artwork frame={frame} open={open} /></div>)}
    </div>
    <div className="vl-carousel-foot"><span>{story.name}</span><div className="vl-directions"><span aria-live="polite">{selected + 1} / {story.frames.length}</span><button type="button" disabled={selected === 0} onClick={() => move(selected - 1)} aria-label={`Previous ${story.name} frame`}><Direction previous /></button><button type="button" disabled={selected === story.frames.length - 1} onClick={() => move(selected + 1)} aria-label={`Next ${story.name} frame`}><Direction /></button></div></div>
  </div>;
}

function Film({ film }) {
  const video = useRef(null);
  const poster = `${base}${film.poster || `${film.id}.webp`}`;
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!playing || !video.current) return;
    const observer = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) video.current?.pause();
    });
    observer.observe(video.current);
    return () => observer.disconnect();
  }, [playing]);
  return <figure className="vl-film">
    <div className="vl-film-stage">
      {playing ? <video ref={video} src={`${base}${film.id}.mp4`} poster={poster} width="900" height="1600" controls autoPlay playsInline preload="metadata" aria-label={film.name} onError={() => setFailed(true)} onPlay={event => {
        document.querySelectorAll('.vilasa-case video').forEach(element => { if (element !== event.currentTarget) element.pause(); });
      }} /> : <button className="vl-film-button" type="button" aria-label={`Play film: ${film.name}`} onClick={() => setPlaying(true)}>
        <img src={poster} width={film.width} height={film.height} alt={film.alt} loading="lazy" decoding="async" style={film.posterScale ? { transform: `scale(${film.posterScale})`, transformOrigin: film.posterOrigin || 'center' } : undefined} />
        <span className="vl-play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7z" /></svg>Play film</span>
      </button>}
    </div>
    <figcaption><span>{film.name}</span><span>{film.duration}</span></figcaption>
    {failed && <p role="alert">The film could not load. <a href={`${base}${film.id}.mp4`}>Open the film</a>.</p>}
  </figure>;
}

function ArtworkViewer({ selected, setSelected, trigger }) {
  const dialog = useRef(null);
  const touch = useRef(null);
  const current = frames[selected ?? 0];
  const change = delta => setSelected(index => (index + delta + frames.length) % frames.length);
  const isOpen = selected !== null;
  useEffect(() => {
    const element = dialog.current;
    if (!isOpen) { if (element.open) element.close(); return; }
    const overflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = overflow; };
  }, [isOpen]);
  return <dialog ref={dialog} className="vl-viewer" aria-label="Vilasa artwork viewer" onCancel={event => { event.preventDefault(); setSelected(null); }} onClose={() => { setSelected(null); trigger.current?.focus({ preventScroll: true }); }} onKeyDown={event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'Home') setSelected(0);
    else if (event.key === 'End') setSelected(frames.length - 1);
    else change(event.key === 'ArrowRight' ? 1 : -1);
  }}>
    {isOpen && <div className="vl-viewer-inner"><header><span>{current.story}</span><button type="button" onClick={() => setSelected(null)} aria-label="Close artwork viewer">Close <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M5 19 19 5" /></svg></button></header>
      <div className="vl-viewer-stage" onTouchStart={event => { touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }} onTouchEnd={event => {
        if (!touch.current) return;
        const x = event.changedTouches[0].clientX - touch.current.x;
        const y = event.changedTouches[0].clientY - touch.current.y;
        if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y)) change(x < 0 ? 1 : -1);
        touch.current = null;
      }}><img src={`${base}${current.file}`} alt={current.alt} width={current.width} height={current.height} /></div>
      <footer><button type="button" aria-label="Previous artwork" onClick={() => change(-1)}><Direction previous /><span>Previous</span></button><span aria-live="polite">{selected + 1} / {frames.length}</span><button type="button" aria-label="Next artwork" onClick={() => change(1)}><span>Next</span><Direction /></button></footer>
    </div>}
  </dialog>;
}

export default function VilasaCase({ Header = VilasaHeader, Seo, PageFooter }) {
  const [selected, setSelected] = useState(null);
  const trigger = useRef(null);
  const open = index => { trigger.current = document.activeElement; setSelected(index); };
  return <>
    <Seo title="Vilasa | Founder Led Social Media | Modern Day" description="A global furniture curator brought into focus. Explore Modern Day’s artistic social creatives and founder led films for Vilasa and Manasa Vadepally." path="/work/vilasa-social" />
    <Header />
    <main className="vilasa-case">
      <section className="vl-opening">
        <header className="vl-opening-copy"><div><span className="vl-kicker">Vilasa / Digital</span><h1>A world through her eye.</h1></div><p>Vilasa curates furniture from around the world. We bring the pieces, the perspective and the person behind them into focus.</p></header>
        <OpeningGallery open={open} />
      </section>

      <section className="vl-founder vl-section" aria-labelledby="vl-founder-title">
        <div className="vl-founder-copy"><h2 id="vl-founder-title">Beautiful pieces. A distinct point of view.</h2><p>A collection can show what is available. A curator reveals what is worth choosing. Our social media work for Vilasa makes that distinction visible.</p><p>We put Manasa Vadepally at the heart of the story. Founder led films introduce her thinking, while considered creatives give the furniture a presence of its own.</p><div className="vl-founder-name"><strong>Manasa Vadepally</strong><span>The eye behind Vilasa</span></div></div>
        <div className="vl-founder-film"><Film film={vilasaFilms.introduction} /></div>
      </section>

      <section className="vl-details vl-section" aria-labelledby="vl-details-title"><header className="vl-chapter-head"><h2 id="vl-details-title">Give the details their moment.</h2><p>A curve, a finish, a pool of light. Our creatives move from the whole object to the detail that makes it worth a second look.</p></header><div className="vl-detail-grid"><Carousel story={stories.lighting} open={open} /><Carousel story={stories.materials} open={open} /></div></section>

      <section className="vl-world vl-section" aria-labelledby="vl-world-title"><header className="vl-chapter-head"><h2 id="vl-world-title">Her eye travels.</h2><p>From Milan’s design conversations to a maker’s workshop, Manasa takes the audience with her. The films turn global sourcing into something people can see and understand.</p></header><div className="vl-world-films"><Film film={vilasaFilms.milan} /><Film film={vilasaFilms.maker} /><Film film={vilasaFilms.expertise} /></div></section>

      <section className="vl-judgment vl-section" aria-labelledby="vl-judgment-title"><header className="vl-chapter-head"><h2 id="vl-judgment-title">Make the thinking useful.</h2><p>How shapes sit together. Why materials belong beside one another. What gives a room its character. Carousels and founder conversations make her judgment part of the daily presence.</p></header><div className="vl-judgment-grid"><Carousel story={stories.pairing} open={open} /><Film film={vilasaFilms.curation} /></div></section>

      <section className="vl-scope vl-section"><div><h2>A curator, brought into focus.</h2><p>Distinctive objects draw the eye. A visible founder gives people a perspective to return to. Together, they make Vilasa’s role as a global furniture curator clear.</p></div><div className="vl-scope-list"><h3>Our role</h3><ul><li>Social media</li><li>Creative direction and design</li><li>Founder led content</li><li>Reels and storytelling</li></ul></div></section>

      <section className="vl-close vl-section"><div><h2>Let the world see your point of view.</h2><p>Build a presence around what makes your business worth knowing.</p></div><div className="vl-close-actions"><a className="vl-primary" href="/contact">Start a conversation</a><a className="vl-link" href="/work/digital">More Digital work</a></div></section>
    </main>
    <PageFooter />
    <ArtworkViewer selected={selected} setSelected={setSelected} trigger={trigger} />
  </>;
}
