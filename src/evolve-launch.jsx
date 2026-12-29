import React, { useEffect, useRef, useState } from 'react';
import Arrow from './arrow';
import { launchPosts, launchFrames, launchImage } from './evolve-launch-data';
import './evolve-launch.css';

const chapters = [
  ['detail', 'Getting there'],
  ['conviction', 'A longer view'],
  ['visit', 'The visit'],
  ['perspective', 'The perspective'],
  ['place', 'The place']
];

function Artwork({ frame, eager = false, small = false, sizes }) {
  return <img
    src={launchImage(frame.id, small)}
    srcSet={small ? undefined : `${launchImage(frame.id, true)} 640w, ${launchImage(frame.id)} ${frame.width}w`}
    sizes={sizes || '(max-width: 620px) calc(100vw - 44px), (max-width: 900px) 45vw, 32vw'}
    width={small ? 640 : frame.width}
    height={small ? 800 : frame.height}
    alt={frame.alt}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
    decoding="async"
  />;
}

function LaunchPost({ number, openFrame, className = '' }) {
  const post = launchPosts[number - 1];
  const track = useRef(null);
  const [slide, setSlide] = useState(0);
  const move = next => {
    const element = track.current;
    if (!element) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollTo({ left: next * element.clientWidth, behavior: reduced ? 'instant' : 'smooth' });
  };
  const onKeyDown = event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? post.frames.length - 1
      : Math.max(0, Math.min(post.frames.length - 1, slide + (event.key === 'ArrowRight' ? 1 : -1)));
    move(next);
  };

  return <figure className={`evolve-post ${className}`} aria-label={post.title}>
    <div className="evolve-frame-track" ref={track} role="region" aria-roledescription="carousel" aria-label={`${post.title} artwork`} onKeyDown={onKeyDown} onScroll={event => {
      const element = event.currentTarget;
      setSlide(Math.max(0, Math.min(post.frames.length - 1, Math.round(element.scrollLeft / element.clientWidth))));
    }}>
      {post.frames.map((frame, index) => <div className="evolve-frame" key={frame.id} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${post.frames.length}`} inert={index !== slide ? true : undefined}>
        <button type="button" className="evolve-artwork-button" onClick={() => openFrame(frame.id)} aria-label={`View larger: ${post.title}, frame ${index + 1}`}>
          <Artwork frame={frame} />
        </button>
      </div>)}
    </div>
    <figcaption className="evolve-post-controls">
      <span className="evolve-post-title">{post.title}</span>
      <span className="evolve-frame-count" aria-live="polite" aria-atomic="true" aria-label={`Frame ${slide + 1} of ${post.frames.length}`}>{slide + 1} / {post.frames.length}</span>
      {post.frames.length > 1 && <div className="evolve-frame-arrows">
        <button type="button" disabled={slide === 0} onClick={() => move(slide - 1)} aria-label={`Previous frame in ${post.title}`}><span className="evolve-reverse"><Arrow direction="right" /></span></button>
        <button type="button" disabled={slide === post.frames.length - 1} onClick={() => move(slide + 1)} aria-label={`Next frame in ${post.title}`}><Arrow direction="right" /></button>
      </div>}
      <button className="evolve-expand" type="button" onClick={() => openFrame(post.frames[slide].id)} aria-label={`Enlarge ${post.title}`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5" /></svg></button>
    </figcaption>
  </figure>;
}

function ChapterHead({ number, title, children }) {
  return <header className="evolve-chapter-head">
    <div className="evolve-chapter-title"><span className="evolve-chapter-number">{number}</span><h2>{title}</h2></div>
    <p>{children}</p>
  </header>;
}

const detailStories = [
  { number: 6, title: 'Getting there', copy: 'Turn the location into a journey people can picture.' },
  { number: 7, title: 'The questions', copy: 'Answer the things a serious buyer wants to ask.' },
  { number: 8, title: 'The scale', copy: 'Make the choice of space visible.' }
];

function DetailDesk({ openFrame }) {
  const [selected, setSelected] = useState(0);
  return <div className="evolve-detail-desk">
    <div className="evolve-detail-notes">
      <div className="evolve-detail-heading"><span className="evolve-chapter-number">01</span><h2>Make every detail count.</h2></div>
      <div className="evolve-detail-options" role="group" aria-label="Explore the launch details">
        {detailStories.map((story, index) => <button type="button" aria-pressed={selected === index} aria-controls="evolve-detail-artwork" onClick={() => setSelected(index)} key={story.number}>
          <Artwork frame={launchPosts[story.number - 1].frames[0]} small />
          <span><strong>{story.title}</strong><span>{story.copy}</span></span>
        </button>)}
      </div>
    </div>
    <div className="evolve-detail-artwork" id="evolve-detail-artwork"><LaunchPost number={detailStories[selected].number} openFrame={openFrame} key={selected} /></div>
  </div>;
}

function LaunchViewer({ selected, onSelect, onClose }) {
  const dialog = useRef(null);
  const touchStart = useRef(null);
  const item = selected === null ? null : launchFrames[selected];
  const isOpen = selected !== null;

  useEffect(() => {
    const element = dialog.current;
    if (!element || !isOpen) return undefined;
    const originalOverflow = document.body.style.overflow;
    const originalPadding = document.body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    element.showModal();
    return () => {
      if (element.open) element.close();
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPadding;
    };
  }, [isOpen]);

  const move = direction => onSelect(Math.max(0, Math.min(launchFrames.length - 1, selected + direction)));
  return <dialog className="evolve-viewer" ref={dialog} aria-labelledby="evolve-viewer-title" onCancel={onClose} onClose={onClose} onClick={event => {
    if (event.target === dialog.current) onClose();
  }} onKeyDown={event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'Home') onSelect(0);
    else if (event.key === 'End') onSelect(launchFrames.length - 1);
    else move(event.key === 'ArrowRight' ? 1 : -1);
  }}>
    {item && <div className="evolve-viewer-inner">
      <div className="evolve-viewer-top"><div><span>Evolve by Dsquare</span><h2 id="evolve-viewer-title">{item.title}</h2></div><button type="button" onClick={onClose} aria-label="Close artwork viewer" autoFocus><span>Close</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" /></svg></button></div>
      <div className="evolve-viewer-image" onTouchStart={event => { touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }} onTouchEnd={event => {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start) return;
        const deltaX = event.changedTouches[0].clientX - start.x;
        const deltaY = event.changedTouches[0].clientY - start.y;
        if (Math.abs(deltaX) > 60 && Math.abs(deltaX) > Math.abs(deltaY) * 1.5) move(deltaX < 0 ? 1 : -1);
      }}><Artwork frame={item} eager sizes="(max-width: 620px) calc(100vw - 28px), 80vw" /></div>
      <div className="evolve-viewer-bottom"><button type="button" disabled={selected === 0} onClick={() => move(-1)} aria-label="Previous launch frame"><span className="evolve-reverse"></span><span>Previous</span></button><p aria-live="polite" aria-atomic="true"><span>Post {String(item.post).padStart(2, '0')} <span aria-hidden="true">/</span> Frame {item.slide} of {item.count}</span><span>{selected + 1} of {launchFrames.length}</span></p><button type="button" disabled={selected === launchFrames.length - 1} onClick={() => move(1)} aria-label="Next launch frame"><span>Next</span></button></div>
    </div>}
  </dialog>;
}

export default function EvolveLaunch({ Header, Seo, PageFooter }) {
  const [selected, setSelected] = useState(null);
  const openFrame = id => setSelected(launchFrames.findIndex(frame => frame.id === id));

  return <>
    <Seo title="Evolve by Dsquare Real Estate Launch | Modern Day" description="How Modern Day launched Evolve by Dsquare through a connected social campaign, from location stories and illustrated maps to buyer questions and invitations to visit." path="/work/evolve" />
    <Header />
    <main className="evolve-case">
      <section className="evolve-opening" aria-labelledby="evolve-title">
        <div className="evolve-opening-copy"><p className="evolve-project-name">Evolve by Dsquare<span>Premium real estate launch</span></p><h1 id="evolve-title">Land with a larger story.</h1><p className="evolve-opening-intro">We launched Evolve with a connected story of place, possibility and the people behind it.</p><a className="evolve-link" href="#evolve-detail">Explore the launch</a><div className="evolve-opening-credit"><span>Modern Day / Digital</span><span>Launch strategy and social content</span></div></div>
        <button type="button" className="evolve-opening-art evolve-artwork-button" onClick={() => openFrame('post-09-01')} aria-label="View the A longer view launch creative"><Artwork frame={launchPosts[8].frames[0]} eager sizes="(max-width: 620px) calc(100vw - 44px), (max-width: 900px) 47vw, 43vw" /></button>
      </section>

      <nav className="evolve-chapter-nav" aria-label="The Evolve launch story" id="evolve-launch-path">{chapters.map(([id, title], index) => <a href={`#evolve-${id}`} key={id}><span>{String(index + 1).padStart(2, '0')}</span>{title}</a>)}</nav>

      <section className="evolve-section evolve-detail" id="evolve-detail"><DetailDesk openFrame={openFrame} /></section>

      <section className="evolve-section evolve-conviction" id="evolve-conviction">
        <ChapterHead number="02" title="Trust before the invitation.">A longer view of the land. A clear next step. A chance to meet the people behind the promise.</ChapterHead>
        <div className="evolve-triptych"><LaunchPost number={9} openFrame={openFrame} /><LaunchPost number={10} openFrame={openFrame} /><LaunchPost number={11} openFrame={openFrame} /></div>
      </section>

      <section className="evolve-section evolve-visit" id="evolve-visit">
        <ChapterHead number="03" title="Make the next step feel closer.">Maps became invitations. The story moved from looking at land to coming to see it.</ChapterHead>
        <div className="evolve-visit-pair"><LaunchPost number={12} openFrame={openFrame} /><LaunchPost number={13} openFrame={openFrame} /></div>
      </section>

      <section className="evolve-section evolve-perspective" id="evolve-perspective">
        <ChapterHead number="04" title="Give it a wider context.">The city’s direction and a different view of ownership gave the location a larger story.</ChapterHead>
        <div className="evolve-perspective-pair"><LaunchPost number={4} openFrame={openFrame} /><LaunchPost number={5} openFrame={openFrame} /></div>
      </section>

      <section className="evolve-section evolve-place" id="evolve-place">
        <ChapterHead number="05" title="The place behind the promise.">Connectivity. Openness. Room to grow. The opening campaign stories made the proposition easy to picture.</ChapterHead>
        <div className="evolve-triptych"><LaunchPost number={1} openFrame={openFrame} /><LaunchPost number={2} openFrame={openFrame} /><LaunchPost number={3} openFrame={openFrame} /></div>
      </section>

      <section className="evolve-scope evolve-section"><div><h2>One place. A connected launch.</h2><button type="button" className="evolve-link" onClick={() => openFrame(launchFrames[0].id)}>View the complete launch <span className="evolve-archive-count">13 posts / 36 frames</span></button></div><ul aria-label="Modern Day’s scope"><li>Launch strategy</li><li>Creative direction</li><li>Social content</li><li>Carousel design</li></ul></section>

      <section className="evolve-close evolve-section"><h2>Make your entrance count.</h2><div><a className="evolve-link" href="/contact">Start a conversation</a><a className="evolve-link" href="/work/digital">More Digital work</a></div></section>
      <LaunchViewer selected={selected} onSelect={setSelected} onClose={() => setSelected(null)} />
    </main>
    <PageFooter />
  </>;
}
