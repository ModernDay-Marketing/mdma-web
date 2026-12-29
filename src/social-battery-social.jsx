import React, { useEffect, useRef, useState } from 'react';
import content from './social-battery-content.json';
import './social-battery-social.css';

const base = '/social-battery/social';
const instagram = 'https://www.instagram.com/drink_socialbattery/';
const cover = id => content.covers.find(item => item.id === id);
const opening = { ...cover(3), title: 'That first sip face', src: `${base}/artwork/public-scenes-2.webp` };

const eventFilms = [
  { id: 'public-introduction', coverId: 20, scene: 'On court', title: 'Start with showing up.', copy: 'A game, a conversation and a first encounter with the drink.' },
  { id: 'run-rave', coverId: 16, scene: 'Run’Rave, Hyderabad', title: 'Follow the music.', copy: 'A shared room. A shared rhythm. A new brand in the crowd.' },
  { id: 'bengaluru-event', coverId: 10, scene: 'Bengaluru', title: 'Take it to the city.', copy: 'Street encounters bring Social Battery into everyday public life.' },
  { id: 'bengaluru-reactions', coverId: 6, scene: 'First reactions', title: 'Give people the mic.', copy: 'First sips and personal reactions become part of the story.' }
].map(film => ({ ...film, src: `${base}/films/${film.id}.mp4`, poster: cover(film.coverId).src, link: cover(film.coverId).link, width: 720, height: 1280 }));

const motionFilms = [
  { id: 'sb00o0', scene: 'The invitation', title: 'A plan lands.', copy: 'A familiar notification becomes an invitation to show up.', width: 720, height: 900 },
  { id: 'sbpop', scene: 'The signal', title: 'Social mode on.', copy: 'Pixels, light and the wordmark move as one.', width: 720, height: 720 },
  { id: 'sfb', scene: 'The product story', title: 'Inside the battery.', copy: 'The product story takes the form of a connected machine.', width: 720, height: 900 },
  { id: 'sb09', scene: 'After hours', title: 'The night moves on.', copy: 'The same brand world follows the next plan.', width: 576, height: 720 }
].map(film => ({ ...film, src: `/social-battery/films/${film.id}.mp4`, poster: `/social-battery/films/${film.id}-poster.jpg` }));
motionFilms.push({ id: 'coming-soon', scene: 'Coming soon', title: 'A charge is building.', copy: 'A motion study for the product chapter still to come.', src: `${base}/films/coming-soon.mp4`, poster: `${base}/campaign/coming-soon.webp`, width: 1080, height: 1920 });

const coverGroups = [
  { title: 'People in motion.', ids: [1, 4, 5, 7, 15, 17, 18, 19] },
  { title: 'Plans worth showing up for.', ids: [9, 11, 12, 13, 14, 23, 24, 27, 28, 29] },
  { title: 'A product with a point of view.', ids: [2, 21, 22, 25, 26] }
];

function Film({ film }) {
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  return <figure className="sb-social-film">
    <div className="sb-social-film-media" style={{ aspectRatio: `${film.width} / ${film.height}` }}>
      {playing && !failed ? <video src={film.src} poster={film.poster} controls autoPlay playsInline preload="metadata" aria-label={`${film.scene}. ${film.title}`} onPlay={event => {
        event.currentTarget.closest('main')?.querySelectorAll('video').forEach(video => { if (video !== event.currentTarget) video.pause(); });
      }} onError={() => setFailed(true)} /> : <>
        <img src={film.poster} alt={`${film.scene}. ${film.title} Cover design.`} width={film.width} height={film.height} loading="lazy" decoding="async" />
        {!failed && <button type="button" onClick={() => setPlaying(true)} aria-label={`Play film: ${film.title}`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 11 7-11 7Z" /></svg>Play film</button>}
      </>}
    </div>
    <figcaption><span className="sb-social-scene">{film.scene}</span><h3>{film.title}</h3><p>{film.copy}</p>{failed && <a href={film.link || film.src} target="_blank" rel="noreferrer">Open the film</a>}</figcaption>
  </figure>;
}

function ArtworkRail({ title, items, onSelect }) {
  const rail = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const update = () => {
    const element = rail.current;
    if (element) setEdge({ start: element.scrollLeft < 9, end: element.scrollLeft + element.clientWidth >= element.scrollWidth - 9 });
  };
  useEffect(() => {
    update();
    const observer = new ResizeObserver(update);
    observer.observe(rail.current);
    return () => observer.disconnect();
  }, []);
  const move = direction => rail.current?.scrollBy({ left: direction * (rail.current.clientWidth - 32), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  return <div className="sb-social-cover-group">
    <div className="sb-social-rail-head"><h3>{title}</h3><div className="sb-social-rail-controls"><span>{items.length} designs</span><button type="button" disabled={edge.start} onClick={() => move(-1)} aria-label={`Previous designs: ${title}`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" /></svg></button><button type="button" disabled={edge.end} onClick={() => move(1)} aria-label={`Next designs: ${title}`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 6 6 6-6 6" /></svg></button></div></div>
    <div className="sb-social-artwork" ref={rail} tabIndex="0" role="region" aria-label={title} onScroll={update}>
      {items.map(item => <figure key={item.src}><button type="button" className="sb-social-artwork-button" onClick={() => onSelect(item)} aria-label={`Enlarge ${item.title}`}><img src={item.src} alt={`Social Battery cover design: ${item.title}`} width={item.width} height={item.height} loading="lazy" decoding="async" /></button><figcaption>{item.title}{item.collaboration && <small>Run’Rave collaboration</small>}</figcaption></figure>)}
    </div>
  </div>;
}

function ArtworkViewer({ selected, onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    if (selected && !dialog.current.open) dialog.current.showModal();
    else if (!selected && dialog.current.open) dialog.current.close();
  }, [selected]);
  return <dialog className="sb-social-viewer" ref={dialog} aria-labelledby="sb-social-viewer-title" onClose={onClose}>
    {selected && <><header><p id="sb-social-viewer-title">{selected.title}</p><button type="button" onClick={onClose} autoFocus>Close</button></header><div className="sb-social-viewer-art"><img src={selected.src} alt={`Complete Social Battery artwork: ${selected.title}`} width={selected.width} height={selected.height} /></div><footer>{selected.collaboration && <span>Run’Rave collaboration</span>}{selected.link && <a href={selected.link} target="_blank" rel="noreferrer">View original Instagram post</a>}</footer></>}
  </dialog>;
}

export default function SocialBatterySocialCase({ Header, Seo, PageFooter }) {
  const [selected, setSelected] = useState(null);
  return <>
    <Seo title="Social Battery Events and Social Media | Modern Day" description="Introducing Social Battery through events, first encounters, campaign films and a complete social cover system. The wider product launch follows once production is complete." path="/work/social-battery-social" />
    <Header />
    <main className="sb-social-case">
      <section className="sb-social-hero" aria-labelledby="sb-social-title">
        <div className="sb-social-hero-copy"><div className="sb-social-masthead"><img src="/social-battery/logo/social-battery-logo-01.svg" alt="Social Battery" width="1080" height="1080" /><span>Digital<br />Public introduction</span></div><h1 id="sb-social-title">First, the people.</h1><p>We’re introducing Social Battery through events and shared moments. The wider product launch follows once production is complete.</p><a className="sb-social-text-link" href="#sb-social-events">Watch the event films</a></div>
        <figure className="sb-social-hero-cover"><button type="button" onClick={() => setSelected(opening)} aria-label="Enlarge That first sip face cover"><img src={opening.src} alt="Social Battery’s That first sip face cover, with a smiling guest, battery graphics and a pink headline" width="1080" height="1920" fetchPriority="high" /></button><figcaption>That first sip face.</figcaption></figure>
      </section>

      <section className="sb-social-events" id="sb-social-events" aria-labelledby="sb-social-events-title"><header className="sb-social-section-head"><h2 id="sb-social-events-title">Start where people already are.</h2><p>Courts, music and city streets. Each event gives people a first encounter with Social Battery.</p></header><div className="sb-social-films">{eventFilms.map(film => <Film key={film.id} film={film} />)}</div></section>

      <section className="sb-social-motion" aria-labelledby="sb-social-motion-title"><header className="sb-social-section-head"><h2 id="sb-social-motion-title">The invitation travels.</h2><p>Characters, pixels and product stories carry the same world into the feed. Motion gives it a rhythm of its own.</p></header><div className="sb-social-films">{motionFilms.map(film => <Film key={film.id} film={film} />)}</div></section>

      <section className="sb-social-campaign" aria-labelledby="sb-social-campaign-title"><header className="sb-social-section-head"><h2 id="sb-social-campaign-title">A world for the everyday plan.</h2><p>Posters, product compositions and the character turn everyday moments into Social Battery stories.</p></header><ArtworkRail title="Campaign artwork." items={content.campaign} onSelect={setSelected} /></section>

      <section className="sb-social-presence" id="sb-social-covers" aria-labelledby="sb-social-presence-title"><header className="sb-social-section-head"><h2 id="sb-social-presence-title">Different moments. One recognisable brand.</h2><p>The cover family gives first sips, everyday plans and product stories a shared visual language. Explore the designs in full.</p></header>{coverGroups.map(group => <ArtworkRail key={group.title} title={group.title} items={group.ids.map(cover)} onSelect={setSelected} />)}<a className="sb-social-text-link sb-social-instagram" href={instagram} target="_blank" rel="noreferrer">Visit Social Battery on Instagram</a></section>

      <section className="sb-social-next" aria-labelledby="sb-social-next-title"><div><h2 id="sb-social-next-title">The story is still being written.</h2><p>Our work now is to build familiarity through events, film and social content. The next chapter begins when production is ready.</p></div><div className="sb-social-next-links"><a className="sb-social-contact" href="/contact">Give your launch a story</a><a className="sb-social-text-link" href="/work/social-battery">Explore the identity and packaging</a></div></section>
      <ArtworkViewer selected={selected} onClose={() => setSelected(null)} />
    </main>
    <PageFooter />
  </>;
}
