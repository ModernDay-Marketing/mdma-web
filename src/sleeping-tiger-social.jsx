import React, { useRef, useState } from 'react';
import Arrow from './arrow';
import './sleeping-tiger-social.css';

const base = '/sleeping-tiger-social/';
const image = name => `${base}${name}.webp`;
const collectionStories = [
  { id: 'collection-colour', name: 'Two colours', title: 'The slower parts of the day.', copy: 'Green and pink become two expressions of the same feeling. A quiet editorial layout gives the fabric and silhouette room to speak.', ratio: '3 / 4', slides: ['The green sleep set on an editorial grid', 'The pink cotton gauze sleep set', 'Slow evenings in the green sleep set', 'Two colours, one favourite sleep set'] },
  { id: 'collection-details', name: 'The little details', title: 'Show what the comfort is made of.', copy: 'A closer look at the cut, texture and finishing brings the product story back to the garment.', ratio: '4 / 5', slides: ['More than the packaging, meet the details of the green set', 'Close views of the cuffs, ruffles and fabric', 'Sleepwear considered, the complete green set', 'Rome sleep set collection closing frame'] },
  { id: 'collection-matcha', name: 'Matcha strawberry latte', title: 'Coffee first. Everything else can wait.', copy: 'A striped set gets a character of its own. A mirror check, a coffee stop and an easy point of view connect the product to a day in its life.', ratio: '4 / 5', slides: ['Meet the striped Matcha Strawberry Latte sleep set', 'Coffee first, a model wearing the striped sleep set at a cafe', 'One more mirror check in the striped set', 'Everything else can wait, three friends in striped sleepwear'] },
  { id: 'collection-rome', name: 'Rome sleep set', title: 'A little sweet. A little unpredictable.', copy: 'A first introduction through two colours, playful gestures and the details that make the set its own.', ratio: '4 / 5', slides: ['Meet the Rome sleep set in green and pink', 'The pink Rome sleep set, framed by colour and playful handwritten notes'] }
];
const everydayStories = [
  { id: 'bedtime', name: 'Bedtime personalities', title: 'What kind of bed person are you?', copy: 'The early bird, the yapper, the snacker and the bookworm. A carousel turns everyday habits into a conversation people can recognise themselves in.', ratio: '4 / 5', slides: ['What kind of bed person are you, two friends in bed', 'The early bird in striped sleepwear', 'The yapper, two friends talking', 'The snacker in the pink sleep set', 'The bookworm with an open book', 'The chaotic bedtime personality', 'Which one are you, friends holding the blue door hanger'] },
  { id: 'comfort', name: 'Comfort, considered', title: 'The fit. The fabric. The feel.', copy: 'Product detail and personality share the same voice. A practical story about the garment still feels like Sleeping Tiger.', ratio: '4 / 5', slides: ['Your pyjamas deserve better', 'The fit, a relaxed sleepwear silhouette', 'The fabric, a close look at the printed set', 'The details in the striped set', 'The feel of the pink sleep set', 'Your eight hour shift ends here, three friends in bed'] },
  { id: 'rituals', name: 'Small rituals', title: 'Some things are simply non negotiable.', copy: 'Fresh sheets. Cancelled plans. Snacks in bed. The content starts with familiar pleasures and lets the product belong naturally.', ratio: '3 / 4', slides: ['Things that just make sense, the green sleep set', 'Cancelled plans, absolutely no guilt', 'Fresh sheets and fresh pyjamas', 'Snacks in bed in pink sleepwear', 'Some things are simply non negotiable'] },
  { id: 'mood', name: 'Pick your mood', title: 'One world. More than one kind of cosy.', copy: 'Colour, objects and outfits become a playful way into the collection, with a distinct mood on every slide.', ratio: '4 / 5', slides: ['Pick your pyjama aesthetic', 'Matcha strawberry latte, calm cool green', 'Strawberry milkshake, sweet playful pink', 'Chic, polished effortless cute', 'Comfy, soft slow cosy', 'Which one are you, collection closing frame'] }
];

const films = {
  'teaser-city': ['An unexpected sight', 'Launch teaser', 1920, 1080],
  'teaser-world': ['A world on its way', 'Launch teaser', 1080, 1920],
  'teaser-signal': ['Coming soon', 'Motion teaser', 3840, 2160],
  launch: ['Meet Sleeping Tiger', 'Launch reel', 2160, 3840],
  'behind-scenes': ['Inside the shoot', 'Reel', 1080, 1920],
  'door-hanger': ['Rest, taken outside', 'Reel', 2160, 3840],
  'green-details': ['A closer kind of comfort', 'Motion post', 1080, 1440],
  'two-colours': ['The softer side', 'Product reel', 1080, 1350],
  'matcha-cafe': ['Meet your matcha', 'Product reel', 2160, 3840],
  streetwear: ['Sleepwear, out for the day', 'Reel', 1080, 1920],
  friends: ['Good company. Soft plans.', 'Reel', 1080, 1920]
};

function Film({ id, eager = false }) {
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [title, format, width, height] = films[id];
  return <figure className="sts-film">
    <div className="sts-film-media" style={{ aspectRatio: `${width} / ${height}` }}>
      {playing ? <video src={`${base}${id}.mp4`} poster={image(id)} controls autoPlay playsInline preload="metadata" aria-label={`${format}: ${title}`} onError={() => setFailed(true)} onPlay={event => {
        document.querySelectorAll('.sts-case video').forEach(video => { if (video !== event.currentTarget) video.pause(); });
      }} /> : <button className="sts-film-play" type="button" onClick={() => setPlaying(true)} aria-label={`Play ${format.toLowerCase()}: ${title}`}>
        <img src={image(id)} alt="" width={width} height={height} loading={eager ? 'eager' : 'lazy'} decoding="async" />
        <span className="sts-play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 11 7-11 7z" /></svg><span>Play film</span></span>
      </button>}
    </div>
    <figcaption><strong>{title}</strong><span>{format}</span></figcaption>
    {failed && <p role="alert">The film could not load. <a href={`${base}${id}.mp4`}>Open the film</a>.</p>}
  </figure>;
}

function Carousel({ story }) {
  const track = useRef(null);
  const [index, setIndex] = useState(0);
  const move = next => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.current?.scrollTo({ left: next * track.current.clientWidth, behavior: reduced ? 'instant' : 'smooth' });
  };
  return <div className="sts-carousel" role="region" aria-roledescription="carousel" aria-label={story.name}>
    <div className="sts-carousel-track" ref={track} tabIndex={0} aria-label={`${story.name} slides. Swipe or use the arrow buttons.`} onScroll={event => {
      const element = event.currentTarget;
      setIndex(Math.round(element.scrollLeft / element.clientWidth));
    }} onKeyDown={event => {
      if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
        event.preventDefault();
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? story.slides.length - 1 : Math.max(0, Math.min(story.slides.length - 1, index + (event.key === 'ArrowRight' ? 1 : -1)));
        move(next);
      }
    }}>
      {story.slides.map((alt, i) => <figure className="sts-carousel-slide" role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${story.slides.length}`} key={alt}>
        <img src={image(`${story.id}-${String(i + 1).padStart(2, '0')}`)} alt={alt} width={story.ratio === '3 / 4' ? 4500 : 1080} height={story.ratio === '3 / 4' ? 6000 : 1350} loading="lazy" decoding="async" style={{ aspectRatio: story.ratio }} />
      </figure>)}
    </div>
    <div className="sts-carousel-controls">
      <span>Carousel</span><span className="sts-slide-count" aria-live="polite" aria-atomic="true">{index + 1} / {story.slides.length}</span>
      <button type="button" disabled={index === 0} onClick={() => move(index - 1)} aria-label={`Previous slide in ${story.name}`}><span className="sts-prev"><Arrow direction="right" /></span></button>
      <button type="button" disabled={index === story.slides.length - 1} onClick={() => move(index + 1)} aria-label={`Next slide in ${story.name}`}><Arrow direction="right" /></button>
    </div>
  </div>;
}

function StoryCollection({ stories, label }) {
  const [selected, setSelected] = useState(0);
  const story = stories[selected];
  return <div className="sts-story-collection">
    <div className="sts-story-notes">
      <div className="sts-story-options" role="group" aria-label={label}>
        {stories.map((item, i) => <button type="button" key={item.id} aria-pressed={i === selected} onClick={() => setSelected(i)}>{item.name}</button>)}
      </div>
      <div className="sts-story-description"><h3>{story.title}</h3><p>{story.copy}</p></div>
    </div>
    <Carousel key={story.id} story={story} />
  </div>;
}

function Teasers() {
  const [selected, setSelected] = useState('teaser-world');
  return <div className="sts-teaser-browser">
    <div className="sts-teaser-screen"><Film id={selected} key={selected} /></div>
    <div className="sts-teaser-choices" role="group" aria-label="Launch teasers">
      {['teaser-city', 'teaser-world', 'teaser-signal'].map(id => <button key={id} type="button" aria-pressed={selected === id} onClick={() => setSelected(id)}>
        <img src={image(id)} alt="" loading="lazy" /><span>{films[id][0]}<small>{films[id][1]}</small></span>
      </button>)}
    </div>
  </div>;
}

const storyFrames = [
  ...['Matcha in hand. Plans? We’ll see.', 'Sip. Smile. Repeat.', 'A little detour?'].map((title, i) => ({ image: `stories-day-${String(i + 2).padStart(2, '0')}`, title, format: 'Story' })),
  ...['One chapter past bedtime', 'Sleepover behaviour', 'Soft plans only', 'Dressed for eight hours', 'Serving looks past bedtime', 'Your kind of wild night'].map((title, i) => ({ image: `stories-night-${String(i + 1).padStart(2, '0')}`, title, format: 'Story' }))
];

function StoryRail() {
  const rail = useRef(null);
  const [position, setPosition] = useState({ start: true, end: false });
  const shift = direction => {
    const element = rail.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element?.scrollBy({ left: direction * (element.firstElementChild.getBoundingClientRect().width + 18), behavior: reduced ? 'instant' : 'smooth' });
  };
  return <div className="sts-stories-browser">
    <div className="sts-rail-actions"><span>Stories</span><div><button type="button" disabled={position.start} onClick={() => shift(-1)} aria-label="Previous Stories"><span className="sts-prev"><Arrow direction="right" /></span></button><button type="button" disabled={position.end} onClick={() => shift(1)} aria-label="Next Stories"><Arrow direction="right" /></button></div></div>
    <div className="sts-story-rail" ref={rail} tabIndex={0} aria-label="Sleeping Tiger Stories. Scroll horizontally to explore." onScroll={event => {
      const element = event.currentTarget;
      setPosition({ start: element.scrollLeft <= 2, end: element.scrollLeft + element.clientWidth >= element.scrollWidth - 2 });
    }}>
      {storyFrames.map(frame => <figure key={frame.image}><img src={image(frame.image)} alt={frame.title} width="1080" height="1920" loading="lazy" decoding="async" /><figcaption><strong>{frame.title}</strong><span>{frame.format}</span></figcaption></figure>)}
    </div>
  </div>;
}

function ChapterHead({ title, children }) {
  return <header className="sts-chapter-head"><h2>{title}</h2><p>{children}</p></header>;
}

export default function SleepingTigerSocial({ Header, Seo, PageFooter }) {
  return <>
    <Seo title="Sleeping Tiger Instagram Launch and Social Media | Modern Day" description="How Modern Day launched and managed Sleeping Tiger on Instagram, from anticipation and launch films to product carousels, reels, static posts and Stories." path="/work/sleeping-tiger-social" />
    <Header />
    <main className="sts-case">
      <section className="sts-hero">
        <div className="sts-hero-copy"><span className="sts-kicker">Digital / Instagram launch and management</span><img className="sts-logo" src={`${base}logo.png`} alt="Sleeping Tiger" width="1891" height="967" /><h1>Wide awake.{' '}On Instagram.</h1><p>We launched Sleeping Tiger on Instagram and handled its social presence. A sleepwear world told through anticipation, product stories and the everyday pleasure of doing a little less.</p><a className="sts-text-link" href="#sts-launch">Enter the launch </a></div>
        <figure className="sts-hero-image"><img src={image('static-cafe')} alt="Comfortable. Cute. Slightly unnecessary. Sleeping Tiger creative with pink sleepwear at a cafe" width="4500" height="6000" fetchPriority="high" /><figcaption>A brand made for rest. A presence full of character.</figcaption></figure>
      </section>

      <section className="sts-anticipation sts-section" id="sts-launch">
        <ChapterHead title={<>First, make{' '}them curious.</>}>The launch began with a glimpse. An oversized door hanger, a flash of colour and a coming soon signal introduced the attitude before the full collection.</ChapterHead>
        <Teasers />
      </section>

      <section className="sts-reveal sts-section">
        <div className="sts-reveal-copy"><span className="sts-kicker">The launch</span><h2>Now, meet{' '}Sleeping Tiger.</h2><p>The reveal brought the collection into focus. The launch film and a look inside the shoot gave the new account a world to step into, from the clothes to the people and the playful props around them.</p><a className="sts-text-link" href="#sts-collection">Explore the collection </a></div>
        <div className="sts-launch-films"><Film id="launch" /><Film id="behind-scenes" /></div>
      </section>

      <section className="sts-products sts-section" id="sts-collection">
        <ChapterHead title={<>Give every set{' '}a story.</>}>Each carousel gives the collection a different way in. Colour sets the mood. The silhouette, fabric and small details give people a reason to look closer.</ChapterHead>
        <StoryCollection stories={collectionStories} label="Product carousel stories" />
        <div className="sts-film-grid sts-product-films">{['two-colours', 'matcha-cafe'].map(id => <Film id={id} key={id} />)}</div>
      </section>

      <section className="sts-everyday sts-section">
        <ChapterHead title={<>Become part{' '}of their everyday.</>}>A launch introduces the name. The content that follows gives it a personality. Familiar rituals and different kinds of cosy make the feed feel like one connected world.</ChapterHead>
        <StoryCollection stories={everydayStories} label="Everyday carousel stories" />
        <div className="sts-motion-posts"><Film id="green-details" /></div>
      </section>

      <section className="sts-statics sts-section">
        <ChapterHead title={<>One frame.{' '}A point of view.</>}>Static posts gave the feed its pauses: a comfort report and a detail story. Different ideas, with the same easy confidence.</ChapterHead>
        <div className="sts-static-grid">{[
          ['static-comfort', 'The comfort report', 'Sleeping Tiger comfort report with a model resting in the green set', 1080, 1350],
          ['static-details', 'Every cosy detail', 'Annotated sleepwear creative showing the details of the collection', 4500, 6000]
        ].map(([id, title, alt, width, height]) => <figure key={id}><img src={image(id)} alt={alt} width={width} height={height} loading="lazy" decoding="async" /><figcaption><strong>{title}</strong><span>Static post</span></figcaption></figure>)}</div>
      </section>

      <section className="sts-outside sts-section">
        <ChapterHead title={<>Comfort has{' '}places to be.</>}>Sleepwear steps out into the day. Reels carry the attitude through the street, a coffee stop and time with friends, keeping the product at the centre.</ChapterHead>
        <div className="sts-film-grid">{['door-hanger', 'streetwear', 'friends'].map(id => <Film id={id} key={id} />)}</div>
      </section>

      <section className="sts-stories sts-section">
        <ChapterHead title={<>Keep the{' '}conversation going.</>}>Stories turn the same world into smaller, more immediate moments. Product introductions, playful prompts and collection invitations keep a recognisable voice across the account.</ChapterHead>
        <StoryRail />
      </section>


      <section className="sts-scope sts-section"><div><span className="sts-kicker">The mandate</span><h2>Launch the account.{' '}Build the presence.</h2></div><div><p>From the first coming soon signal to the creative work that followed, Modern Day launched and handled Sleeping Tiger’s Instagram presence.</p><ul>{['Instagram launch', 'Social media management', 'Creative direction', 'Static posts and carousels', 'Reels and motion', 'Stories'].map(item => <li key={item}>{item}</li>)}</ul></div></section>
      <section className="sts-next sts-section"><div><span className="sts-kicker">The other side of the story</span><h2>Before the feed,{' '}there was a world.</h2><p>Explore the Sleeping Tiger identity, character and packaging in the Design exhibition.</p><a className="sts-text-link" href="/work/sleeping-tiger">Enter the identity story </a></div><img src={`${base}logo.png`} alt="Sleeping Tiger identity with an orange wordmark and a blue sleeping tiger" width="1891" height="967" loading="lazy" /></section>
      <section className="sts-close sts-section" aria-labelledby="sts-close-title">
        <div className="sts-close-copy"><h2 id="sts-close-title">Give your brand a daily presence.</h2><p>Tell us what you are building. We’ll help your brand show up with clarity and character.</p></div>
        <div className="sts-close-actions"><a className="sts-primary-action" href="/contact">Start a conversation</a><a className="sts-secondary-action" href="/work/digital">More Digital work</a></div>
      </section>
    </main>
    <PageFooter />
  </>;
}
