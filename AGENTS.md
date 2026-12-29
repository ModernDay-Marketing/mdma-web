# Modern Day Website Master Playbook

**Project:** Modern Day Marketing Agency website  
**Owner:** Dharma Teja  
**Primary market:** Hyderabad, India, with national and international ambitions  
**Primary production URL:** https://modern-day.vercel.app  
**Original website domain:** https://www.modernday.in
**Canonical SEO domain:** https://moderndaymarketingagency.com
**Secondary deployment:** https://modern-day-hyderabad.dharmateja29.chatgpt.site  
**Last major design review:** 31 July 2026  
**Review cadence:** Update this file whenever a material design, writing, architecture, CMS, or deployment decision changes.

This is the governing source of truth for all future work on the Modern Day website. Read it before changing the site. Preserve the decisions below unless Dharma explicitly changes them.

---

## 1. The central idea

> The website is not the portfolio.  
> The website is the museum.  
> The case studies are the exhibitions.

The website should feel like entering a founder's paradise. A founder or enterprise decision maker should immediately feel that Modern Day can understand the company in their head, sharpen it, and make it impossible to ignore.

The experience must feel:

- Founder led
- Precise
- Adventurous
- Quietly confident
- Highly considered
- Enterprise ready
- Creative without becoming difficult to use
- Minimal without feeling empty
- Interactive without becoming a demo reel

The visitor should never feel that they are browsing a conventional agency template.

### The single job of the site

Convert conviction into trust. Show that Modern Day can build both the enduring brand and the daily market presence around it.

### The two wings

Modern Day has two distinct practices. Never blur them into a vague list of services.

| Wing | Plain meaning | Strategic meaning | Typical outputs |
|---|---|---|---|
| Design | Logos, identity, packaging, and brand systems | Build the brand people recognise | Strategy, verbal identity, visual identity, packaging, product design, rollout, governance |
| Digital | Social media, content, reels, and campaigns | Build the presence people keep noticing | Social strategy, editorial systems, production, campaigns, advertising, community, intelligence |

The practices share one standard but must remain easy to distinguish. A visitor should immediately understand that Design includes logo and identity work, while Digital includes social media and content work.

---

## 2. Non negotiable brand principles

### 2.1 Design philosophy

The visual philosophy combines:

- Dieter Rams clarity and usefulness
- Braun instrument logic
- Teenage Engineering playfulness and tactility
- Museum scale spacing and curation
- Modern editorial typography

Do not imitate these references literally. Use their principles: hierarchy, honest materials, functional controls, disciplined spacing, and meaningful interaction.

### 2.2 Restraint

Spend boldness in one place per section. If the animation is expressive, the typography and layout around it should be quiet. If a case study image is visually rich, the copy should become shorter and more factual.

Do not add decorative graphs, Three.js objects, labels, captions, numbering, or controls unless they communicate a real idea.

### 2.3 Meaning before spectacle

Every visual device must answer one of these questions:

1. What does Modern Day do?
2. How does the work become better?
3. Which practice is the visitor entering?
4. What was designed and why?
5. What should the visitor do next?

If a visual element answers none of these, remove it.

### 2.4 Never allow text collisions

Text must have its own clear territory. Do not place large copy over a model, image, face, product, decorative form, or another text block.

Specific rules:

- Large display type must use a line height that contains the actual glyphs.
- For the homepage gateway titles, keep line height at `0.88` or more.
- Supporting sentences must have a deliberate gap after display titles.
- Test at wide laptop and desktop sizes where viewport based type can become unexpectedly large.
- Do not solve collisions by hiding meaningful copy on desktop.
- On mobile, stack the visual, controls, and copy instead of layering them.

The overlap visible in the July 2026 Digital gateway screenshot is a known failure mode. It was caused by a `0.72` title line height paired with a very large capped font size. The corrected title rule is:

```css
.home-wing-card h2 {
  margin: 32px 0 34px;
  font-size: clamp(84px, 10.5vw, 170px);
  line-height: .88;
  letter-spacing: -.095em;
}
```

Do not regress this.

---

## 3. Writing system

### 3.1 Voice

Write with founder energy and enterprise discipline.

The voice is:

- Clear before clever
- Confident without boasting
- Specific without becoming technical
- Story led without becoming long
- Ambitious without using empty superlatives
- Human, direct, and active

Write from the client's side of the screen. Explain what changes for the business, not how impressive the agency thinks it is.

### 3.2 Punctuation rule

Avoid hyphens, en dashes, and em dashes in visible website copy. Use a full stop, comma, colon, parentheses, or a rewritten sentence.

This rule applies to:

- Headlines
- Body copy
- Labels
- Captions
- Buttons
- SEO titles where practical
- Footer copy
- Case study storytelling

It does not require changing technical identifiers, URLs, file names, code, slugs, database values, or established brand names.

Examples:

| Avoid | Use |
|---|---|
| Founder-led | Founder led |
| We build brands—and momentum | We build brands and momentum |
| Always-on content | Content that works every day |
| Mon—Fri | Mon to Fri |

### 3.3 Preferred language

Use words such as:

- Recognise
- Notice
- Conviction
- Structure
- Rhythm
- Presence
- System
- Identity
- Momentum
- Clarity
- Useful
- Enduring
- Daily

Use industry terms only when they improve understanding. Acceptable jargon includes brand strategy, identity system, editorial system, governance, performance intelligence, campaign platform, and content production.

### 3.4 Language to avoid

Avoid:

- Forced explanatory language
- Generic agency hype
- Empty innovation claims
- Repeated claims of being disruptive
- Long paragraphs that say one simple thing
- Copy that describes the interface rather than guiding the visitor
- The phrase “Move through the system”
- The phrase “We did not stop at the bottle”
- Claims about client results that are not verified
- Invented brand relationships

“Choose an entrance” is approved and should remain. It is useful because it connects the museum metaphor to the two practices.

### 3.5 Copy density

Desktop can hold more narrative than mobile, but neither should feel like continuous reading.

For case studies:

- One strong idea per section
- Prefer a short headline and one compact paragraph
- Let images carry evidence
- On mobile, shorten or hide secondary captions before shrinking type excessively
- Avoid consecutive text only sections
- Do not repeat the same project claim in the hero, brief, overview, and outcome

---

## 4. Visual design system

### 4.1 Core tokens

The global tokens are defined at the top of `src/styles.css`.

| Token | Value | Use |
|---|---|---|
| `--paper` | `#efefeb` | Primary page background and light surfaces |
| `--ink` | `#181a17` | Primary text, dark surfaces, strong controls |
| `--muted` | `#71756d` | Secondary information |
| `--line` | `#c9cbc4` | Structural rules and quiet borders |
| `--panel` | `#dfe0da` | Secondary neutral panels |
| `--signal` | `#ec5b32` | Orange action and meaning signal |
| `--acid` | `#c7dd3d` | Digital wing and high energy surfaces |

Do not add a new global color without documenting why the existing tokens cannot perform the job.

### 4.2 Typography

| Role | Typeface | Typical use |
|---|---|---|
| Display and body | Manrope | Headlines, body copy, navigation, buttons |
| Utility | DM Mono | Labels, metadata, categories, system language, captions |

Fonts load through Google Fonts in `index.html`.

Typography behavior:

- Display type uses tight tracking and compact line height.
- Body copy must remain comfortable and readable.
- Utility text is uppercase, small, and sparse.
- Do not use mono text for paragraphs.
- Do not reduce mobile utility copy below practical readability.
- Large type is allowed only when the containing layout reserves enough space.

### 4.3 Borders and shapes

- Prefer one pixel borders.
- Prefer square corners.
- Avoid generic rounded cards and pill buttons.
- Circles, grids, frames, and alignment bars are allowed when they represent rhythm, reach, structure, or form.
- Avoid decorative blobs and generic gradients.

### 4.4 Spacing

Spacing should feel architectural.

- Desktop page edges generally use `clamp(22px, 4vw, 64px)`.
- Mobile page edges generally use `22px`.
- Separate major ideas with section scale spacing, not repeated cards.
- Use rules and negative space to group information.
- Do not place a paragraph directly against a display title.

### 4.5 Logo assets

Approved Modern Day brand assets live in `public/brand`.

| File | Use |
|---|---|
| `modern-day-marketing-agency-transparent.png` | Primary horizontal header and footer logo |
| `modern-day-logo.png` | Studio login and compact brand applications |
| `modern-day-icon.png` | Favicon and app icon |
| `modern-day-share.png` | Social sharing preview |

Do not recreate the logo with live text. Use the supplied logo assets. Preserve aspect ratio. Do not add effects, shadows, outlines, or alternative colors unless Dharma supplies an approved version.

---

## 5. Homepage specification

### Approved website publication (29 December 2026)

Dharma approved publishing the reviewed homepage, shared reading hierarchy, compact inline Back control and Social Battery public introduction on the primary website and existing secondary Site. This supersedes the local only status for the reviewed homepage. Preserve unrelated unfinished case studies and the already published Evolve, Decorama, Vilasa and Sleeping Tiger exhibitions. Social Battery uses the smiling That first sip face cover, nine original films, six campaign artworks and 28 selected cover concepts. Both running low variants remain excluded.

### Reading hierarchy and restraint revision (29 December 2026)

Dharma rejected the repeated decorative arrows, oversized empty gaps, forced line breaks and competing text sizes across the website. The mobile About page was the explicit example: a section title, oversized article headings, tiny numbered labels and differently coloured headings competed for attention. This revision supersedes the earlier instruction to append SVG arrows to text links.

- Shared public page typography is defined in `src/site-hierarchy.css`, imported after the page styles in `src/main.jsx`. Use five roles: page title (48 to 104px), section title (32 to 64px), article heading (22 to 30px), body (16 to 18px), and utility information (12px). Use comfortable line heights and restrained tracking. Do not reintroduce a separate display scale in every section.
- The homepage statement and the Design and Digital entrance names have deliberate role specific exceptions. Preserve “Business as unusual.”, “Choose an entrance.”, the two distinct practices, their plain scope descriptions, the supplied logo and the interactive brand artwork.
- Allow narrative titles and sentences to wrap naturally. Do not insert manual line breaks to make ordinary copy feel designed. Authored artwork, addresses and purposeful graphic compositions may retain necessary line breaks.
- Remove decorative arrows from text links and the repeated extra captions and rules around them. Functional controls such as play, carousel direction, disclosure, menu and browser return remain usable and recognisable.
- Ordinary content sections use approximately 48 to 80px of vertical space. Do not impose full screen heights or empty card tracks on text chapters. Image and interactive stages retain the dimensions their content needs.
- The homepage project entrances are a compact, image free list with project names, a quiet practice label and a factual description. Keep the links clear through type, hover and keyboard focus rather than a repeated arrow or outlined row.
- The About independence chapter uses one section heading, a short introduction and three equal article headings with normal body copy. Keep its article headings the same size and colour. Founder details, two verified studio facts and native principle disclosures remain available.
- Apply the shared hierarchy to the public studio pages and custom case study narration. Preserve the supplied project artwork, aspect ratios, identity palettes, source films and interactive controls. Studio administration and private pricing content retain their existing access model.


### 5.1 Purpose

The homepage opens as a rotating exhibition of selected work. It should establish Modern Day through evidence, then ask the visitor to choose between Digital and Design below the opening viewport.

### 5.2 Current hero copy

Approved headline:

> Be the company
> people remember.

Approved supporting sentence:

> We help ambitious companies look distinct, speak clearly and feel worth choosing.

The selected project title, practice, scope and one factual sentence update with the active album.

### 5.3 Hero layout

The hero is a full screen black glass exhibition beneath the dark homepage header.

- The headline owns a clear zone at the top.
- A cylindrical album carousel spans the viewport and shows seven selected Design and Digital projects.
- The active project is centred, fully legible and framed in orange.
- Adjacent projects recede around a visible circular orbit.
- Project details and direct navigation occupy a separate footer rail.
- The homepage selection includes Design Commune and Social Battery. Helios Stone is not part of the homepage carousel.
- Mobile retains the same composition with a smaller headline, a touch sized active album and compact controls.
- No copy may overlap the project artwork.

### 5.4 Carousel behavior

The carousel should feel like a physical media library, not an autoplaying gallery.

- Pointer and touch dragging follow movement directly.
- Release velocity creates inertia, friction and a spring settled snap.
- Mouse wheel, trackpad, arrow keys and explicit previous and next controls are supported.
- The wheel journey is finite. After the visitor reaches the final project, the next downward gesture moves into the page so the carousel never traps vertical scrolling.
- Inactive albums can be selected directly. The active album opens its case study.
- A visible “See more work” action takes visitors directly to the Design and Digital practice entrances.
- Motion is implemented with lightweight DOM transforms and requestAnimationFrame. Do not move it to Three.js unless measured performance proves a need.
- The animation loop stops after the carousel settles.
- Reduced motion moves directly between settled states.
- Keep the orbit and interface quiet so the work remains the visual focus.

### 5.5 Majestic transition and practice entrances

The hero is followed by a full viewport transition that prepares the visitor for the two practices.

Approved transition statement:

> Every enduring company is built twice.  
> First, it becomes unmistakable.  
> Then, unmissable.

Supporting logic:

- Design gives the business a form only it can own.
- Digital gives that form rhythm, reach and a place in people’s minds.
- A subtle p5.js field may sit behind this transition, but the writing remains dominant.

The next full viewport contains exactly two direct entrances:

- Design: “Build the world.” Links to `/work/design`.
- Digital: “Move the market.” Links to `/work/digital`.

The choice banner uses the approved line “Choose an entrance.” Each door includes a clear Enter Design or Enter Digital action with light arrival and hover motion. The entrances retain equal columns on mobile and desktop. Do not collapse the animated hero, majestic transition, and entrances into one average card layout.

Homepage carousel covers live in `public/home-albums` as compact WebP assets. Do not point the homepage carousel at full case study heroes.

---

## 6. Work and case study rules

### Temporary client presentations (16 October 2026)

- Ninety North has an unlisted client review in a randomly named directory under `public/review`. This is a temporary presentation of three proposals, separate from the existing public Ninety North case study.
- Serve the standalone introduction, three reading views, page previews and original supplied PDFs from this directory. Keep the review URL out of the public application bundle, navigation, portfolio and sitemap.
- Review pages and assets use `X-Robots-Tag: noindex, nofollow, noarchive`, no referrer and no store headers. This is link based access, not authentication. Anyone holding the URL can open or share it.
- The repository remote is public. Keep client review directories ignored and never push their files or unique URLs to that remote. Deploy local review assets directly to the linked Vercel project.
- Keep forward arrows immediately beside their action labels (roughly 9px to 10px gap), using consistent small SVG strokes. The options page and every reading view close with a visible Modern Day logo, the short description “Branding, design and digital.”, and an orange Visit Modern Day button opening the website in a separate tab. Keep that studio invitation visible in the initial desktop view.
- On desktop, keep the review introduction compact (display title capped at 64px). At laptop sizes, all three preview images and their presentation actions should fit in the first view without scrolling away from the headline. Keep natural scrolling for small screens and browser zoom; do not force a fixed page height.
- Client review copy stays minimal: one short introduction, one sentence per direction, and no repeated explanation above the PDF sheets. Direction 03’s cover thumbnail is enlarged only within its preview frame. Open PDF uses lightweight, standard PDF copies in the same tab for mobile compatibility; preserve the supplied original files separately.
- PDF sheets may have different page sizes. Reading view images must use each rendered image’s actual width and height with natural aspect ratio. Never apply one shared sheet ratio; this distorted the Direction 03 dock icon on sheet 12.
- Review navigation always returns to the three directions. The optional Modern Day website link opens in a separate tab.
- The readable review entrance is `/90-north-logo-directions/`, served from the ignored `public/90-north-logo-directions` directory with noindex and no store headers. Its reading views use the original review assets. `modernday.in` currently forwards only its root to the canonical domain; its path forwarding needs registrar configuration.
- To retire this review, delete its entire directory and the readable entrance directory, then redeploy. Keep the generic `/review` headers and unavailable page so retired links return 404 rather than the homepage. Previously saved copies cannot be revoked.
- The shared work header includes an inline Back control (`src/work-back.jsx`, `src/work-back.css`) for work indexes and case studies. Dharma rejected a separate full width Back strip on 29 December 2026. Keep Back beside the logo in the existing navigation, with a 44px touch target and no extra row or divider. On work pages it takes the mobile About shortcut’s place; About remains available in Menu. Other pages keep the About shortcut. Return through browser history when arriving from this site; direct visits fall back to the relevant practice or the homepage entrance anchor.

### 6.1 Work index

The `/work` index is typography led and intentionally has no project images. Images appear only after entering a case study.

The index can be filtered into:

- `/work/design`
- `/work/digital`

A small persistent switch lets visitors move between Design and Digital while inside a wing.

### 6.2 Existing custom case studies

| Route | Wing | Subject |
|---|---|---|
| `/work/egg-break` | Design | Brand, packaging, bottle, product system, characters, brochure, fleet |
| `/work/eagle-stone` | Design | Premium natural stone identity |
| `/work/ghar-culture` | Design | Indian design heritage, marble craft, and the feeling of home |
| `/work/design-commune` | Design | Modular identity, architectural negative space, and a continuous DC monogram |
| `/work/malle-social` | Digital | Campaign photography across golf and pickleball |
| `/work/the-sanctuary` | Digital | Hospitality content and visual atmosphere |
| `/work/helios-social` | Digital | Stone brand social media, reels, material stories |
| `/work/grey-rose-social` | Digital | Interior designer founder positioning, international reels, sourcing, and brand development |
| `/work/agartha-social` | Digital | Real estate and community storytelling |
| `/work/dat-social` | Digital | Spatial technology social media, reels, and website design |

Each important new case study should be custom coded. Do not introduce a generic case study creation form.

### 6.3 Imported legacy projects

`src/project-catalog.json` contains 30 projects fetched from the original Modern Day website. `src/project-copy.js` supplies clearer summaries and wing classifications for those records.

Use the imported catalog as source material, not as final creative direction. When promoting a legacy project into a full case study:

1. Verify the source material.
2. Confirm the correct wing.
3. Rewrite the copy in the current Modern Day voice.
4. Create a custom route and page structure.
5. Add SEO metadata and sitemap entry.
6. Add the project to the inline editor lists if it should be editable.

### 6.4 Case study storytelling sequence

A case study should usually move through:

1. Premise
2. Business or category problem
3. Central idea
4. Design or content system
5. Important details
6. Application in the real world
7. Scope
8. Next relevant action

Do not force every project into identical section names. The structure should reflect the actual work.

### 6.5 Image treatment

- Use high resolution images.
- Keep correct aspect ratios.
- Provide useful alt text.
- Use lazy loading below the fold.
- Keep raw project evidence recognisable.
- Improve backgrounds, light, and presentation only when it makes the design easier to understand.
- Generated or edited product imagery must look physically plausible and should not feel synthetic.
- Do not fabricate business outcomes.

---

## 7. EggBreak case study memory

EggBreak is a flagship example of how Modern Day creates an entire brand world, not only a logo or pack.

### 7.1 What Modern Day designed

- Brand strategy
- Name expression and identity
- EB symbol
- Wordmark
- Omelette lockup
- Bottle structure
- Bottle grip
- Vertical egg count system
- Packaging family
- Brochure
- Character family
- Stationery
- Refrigerated fleet graphics
- Both truck sides
- Cab and front treatment
- Rear doors

### 7.2 Logo logic

- The egg symbol is tilted.
- The left side reads as E.
- The cracked right side reads as B.
- Together the shape becomes EB.
- The G contains a break detail.
- The complete EggBreak wordmark can sit across an omelette shaped ground.
- The wordmark should cross the omelette shape rather than looking trapped inside it.

Do not show a straight upright egg when explaining the EB symbol.

### 7.3 Bottle story

The bottle was designed as part of the product experience.

Important evidence:

- 3D work in progress structure studies
- Full grip for a full bottle
- Side handle and grip study
- Vertical count scale that explains how many eggs remain
- Measure detail
- Open, shake, and pour behavior

### 7.4 Character family

EggBreak uses a family of egg characters to communicate personality and product behavior. Each character should feel distinct. They are a brand system, not a decorative mascot collection.

### 7.5 Fleet

Prefer the 3D fleet presentation. Show the truck as a complete moving brand environment. Do not show only one side. Do not restore the removed Side A and Side B explanation section.

### 7.6 Image art direction

When generating new EggBreak product placement imagery:

- Use clean, believable studio or kitchen light.
- Keep the real packaging artwork accurate.
- Use eggshell fragments sparingly when aesthetics need context.
- Do not introduce visible yolk or raw egg unless Dharma explicitly requests it.
- Avoid obvious AI artifacts, impossible label geometry, duplicated objects, false reflections, or unreadable typography.

Approved local EggBreak asset groups live in:

- `public/images/egg-break`
- `public/images/egg-break/v2`
- `public/images/egg-break/v3`

---

## 7A. Ghar Culture case study memory

Ghar Culture is a presentation led identity exhibition. Its story must follow the design process in the approved brand presentation:

1. The permanence of marble
2. Indian visual memory and the moodboard
3. Sketch exploration
4. Wordmark construction
5. Monogram reduction
6. Deep red, black, and warm white palette
7. Marble object applications
8. The wider image world

The writing should build from conviction to proof, with the same narrative momentum as EggBreak. Approved central lines include “Built to outlive the moment” and “Some materials do not follow time. They hold it.”

The master Ghar Culture mark lives at `public/images/ghar-culture/ghar-culture-logo.png`. Use the supplied artwork rather than recreating the logo with live type. Preserve its proportions. White versions on deep red and black may be produced with a simple monochrome inversion because the source mark is black and transparent.

Presentation evidence lives in `public/images/ghar-culture/deck`. Keep those frames in their original narrative order. The local case study palette is deep red `#800006`, black `#0b0b0b`, warm white `#f2f0eb`, and a quiet stone neutral. Do not turn the project into a generic luxury marble story or invent commercial outcomes.

## 7B. Design Commune case study memory

Design Commune is a custom identity exhibition built around one central idea: two initials become one continuous architectural space. The case study must preserve this narrative order:

1. D and C as one connected monogram
2. Exploration across initials, architectural forms, community, and infinity
3. Construction from one proportional module
4. A continuous path through the mark
5. Negative space interpreted as rooms
6. The mark extended into a repeatable pattern system
7. The full lockup, red, black, and warm white identity
8. Stationery as proof of the system in use

The signature interaction is the live mark and its modular construction, not a slideshow of supplied mockups. Use the supplied vector lockup for final logo applications. Preserve the local palette of signal red `#cc0017`, black `#090909`, and warm white `#f3f2ee`. Approved central lines include “Two initials. One continuous space.” and “Designing together. Growing together.” Do not reduce the identity to a generic infinity symbol or invent business outcomes.

---

## 7C. Sleeping Tiger case study memory

Sleeping Tiger is a custom Design exhibition for a premium accessible sleepwear brand. Its central tension is strength at rest: powerful without aggression, warm without becoming childish, and distinctive without placing the mascot on every surface.

The case study must preserve this story:

1. Category conventions and visual research
2. Pencil sketch, stripe rhythm, vector refinement, and facial details
3. Thick, cosy wordmark development
4. Three placement trials shown explicitly as work in progress
5. The approved final orange wordmark with blue sleeping tiger
6. The matcha and strawberry launch collection
7. Woven label, frosted inner bag, hang tag, outer bag, door hanger, and stickers

The final logo source of truth is the transparent high resolution artwork at `public/images/sleeping-tiger/logo-color-hq.png`. The three placement studies named Midnight Curl, Hidden Prowl, and Resting Stripe are development routes, not final or alternate logos. Do not describe them otherwise.

The local identity palette is Sunset Dream `#FC5F1A`, Deep Slumber `#0261D5`, Midnight Black `#000000`, and Pillow Cloud `#FFFFFF`. The launch collection adds a restrained matcha green and dusty strawberry pink.

Keep branding deliberate. The clothing should be carried by colour, cut, piping, pockets, and material. Put the identity on the neck label, hang tag, bags, door hanger, and sticker sheet. The warm kraft craft bag is a distinct application and should appear in its own chapter. Do not add the logo or tiger to unrelated props, bedding, mugs, or every available surface. The complete supplied sticker sheet belongs together in its own section and should not be remixed into invented merchandise.

## 7D. Grey Rose Interiors case study memory

Grey Rose Interiors is a custom Digital exhibition built around making the founder visible as the design expert behind the studio. The story uses sixteen reels in four equal chapters:

1. Point of view and design judgment
2. International exposure in Bali and China
3. Global sourcing and material intelligence
4. Finished work, values, and trust

Use the supplied Grey Rose logo artwork rather than recreating the mark with live type. The local palette is dusty rose `#A08B8B`, Baltic Sea `#1F1D22`, brown `#715B44`, silver, and warm white. The opening view leads with the China travel film because it is the most immediate expression of the founder’s curiosity and global eye. Selected static creatives appear before the identity and reel chapters. Show every creative sheet at its complete portrait ratio, label it only by month, and do not link the artwork to Instagram. The reel story still follows four equal chapters, beginning with Aesthetics in three words. Reel cards must load as poster images and create a video player only after the visitor chooses to play. Travel footage must read as evidence of observation, market exposure, and sourcing knowledge rather than lifestyle content. Do not invent audience growth, engagement, leads, or commercial outcomes.

## 7E. Malle campaign photography case study memory

Malle is a custom Digital exhibition for a photography only mandate. The case study is built around one collection moving through two sporting worlds:

1. Golf uses natural sunset light, long shadows, open space, and a quiet editorial pace.
2. Pickleball uses court green, bright pink, graphic paddles, group energy, and active frames.
3. The transition between the two is a meaningful change of ends, not a generic gallery break.

Keep the scope truthful: shoot direction, photography, and natural light. Do not imply that Modern Day created the Malle identity, clothing, styling, social strategy, or commercial outcomes. Use the supplied edited photographs from the Malle shoot and preserve their natural proportions where the layout allows.

## 7F. ModCon social media case study memory

ModCon is a custom Digital exhibition for an eleven reel social media campaign. The content system has four clear roles:

1. Four files named for Manikanta form the founder led chapter and establish trust, design judgment, location perspective, and conviction around Tukkuguda.
2. Three city context reels explain Hyderabad through connectivity, access, and the emerging South Hyderabad growth corridor.
3. Three project stories cover biophilic living, the Tukkuguda proposition, and ModCon One as a commercial opportunity.
4. The office inauguration film is a company moment that makes culture and progress visible.

Keep every source reel in portrait format and preserve its original edit, subtitles, and audio. Use local, web optimised copies with poster images for reliable playback. Do not invent audience growth, engagement, leads, project performance, or property returns. The central idea is that ModCon social content should show why the company, place, and project matter, not only what is being built.

## 7G. DAT digital presence case study memory

DAT is a custom Digital exhibition for a spatial technology company. Modern Day created the company website and a compact social media system made from four carousel stories and three short reels. The case study should make complex technology feel immediate through controlled motion, precise writing, dimensional imagery, and a dark cyan led visual world.

Preserve every supplied carousel at its original 4:5 ratio. Animated frames and embedded video slides must remain in motion. Visitors can let each sequence advance or choose an individual frame. Keep reels in their original format and audio, with deliberate playback controls. Present `https://deftntact.com/` as website work designed and built by Modern Day. Do not invent audience growth, engagement, leads, product performance, or commercial outcomes.

## 7K. Evolve by Dsquare real estate launch

Evolve has a custom Digital exhibition at `/work/evolve`, implemented in `src/evolve-launch.jsx`, `src/evolve-launch-data.js` and its scoped stylesheet. Dharma supplied the launch work and confirmed Modern Day launched the premium real estate brand. The exhibition tells the social launch through the place, its wider context, practical details, conviction and the invitation to visit. Keep the writing compact and let the supplied artwork carry the detail.

Dharma preferred the colour combination in Getting there, A longer view and The invitation and asked for those sections to lead. The opening now uses the supplied Roots that appreciate creative. The exhibition order is practical details (posts 6 to 8), conviction and invitation (9 to 11), the visit (12 and 13), wider context (4 and 5), then the place (1 to 3). Keep forest and olive backgrounds with cream typography through the opening campaign chapters; the paper background and earlier place studies belong lower on the page. Chapter links and numbers follow this exhibition order. The complete artwork viewer retains the original numbered post sequence.

The supplied Drive folder contains thirteen numbered posts and thirty six image frames. Preserve every frame, its original 4:5 proportion and the authored order within each post. Posts 1 to 3 introduce connectivity, the overview and space to grow; 4 and 5 establish city context and a different ownership perspective; 6 to 8 cover routes, questions and scale; 9 to 11 develop the longer view, invitation and people behind the project; 12 and 13 bring the story back to a visit. The complete artwork viewer follows the original numbered sequence. Do not present these still images as films or motion posts.

Use the supplied Evolve artwork and logo lockups inside it. The local olive `#4a4f3b`, forest `#2e331f` and cream `#e1d5b6` are sampled from the launch creatives and must stay scoped to this exhibition. Botanical drawings, contour lines, maps and roads already carry the visual story. Do not add fabricated property renders, decorative 3D scenes or invented applications. Optimised local WebP assets live in `public/evolve-launch` with smaller responsive copies. Keep original downloads and source manifests outside the public exhibition.

Carousel controls support swipe, buttons and keyboard navigation. The enlarged artwork viewer preserves full frames, supports keyboard and touch navigation across all thirty six frames, closes with Escape and restores focus. Keep the Digital work index image free, include Evolve in its custom project and published registry fallbacks, and retain shared navigation, the practice switch and Back behaviour.

The public scope is “Social media content”. Dharma asked to keep this as one plain scope label and remove the separate carousel design label. Do not imply Modern Day designed the real estate development or Evolve identity, bought media, generated leads, sold plots or achieved unverified commercial results. Travel times, development context, site information and investment language inside the supplied campaign artwork are original campaign evidence, not independently verified current property claims. Do not turn those into new agency claims.

Dharma approved the green first arrangement for publication on the main website on 29 December 2026. The public address is `https://moderndaymarketingagency.com/work/evolve`, with entries in Digital work, the main work index and the sitemap. Production releases must preserve the current live homepage, existing case studies, private pricing and review routing, and unrelated pending work. The initial release adds the approved Evolve entry and media to the existing static production deployment rather than deploying the entire dirty workspace. Its release builder is `.codex-build/evolve-production/build-release.mjs`; the isolated review builder remains `.codex-build/evolve-review/build.mjs`. Keep the normal source route and project registry in `src/main.jsx` for subsequent full source builds.

## 7M. Decorama social campaigns

Decorama has a custom Digital exhibition at `/work/decorama-social`, implemented in `src/decorama-case.jsx`, `src/decorama-data.js` and its scoped stylesheet. Dharma supplied the campaign archive and Instagram account and explicitly asked for a strict visual edit: use only the most beautiful work and make the presentation elegant and rich.

Decorama offers interior finishes and decorative products. The exhibition connects material to room and room to feeling. Its opening line is “A feeling for living.” Keep the narrative compact and image led, with natural title wrapping and the shared public type hierarchy.

The current selection contains eight complete carousel stories, twenty five frames and two complete films. Preserve their authored frame order and full proportions. The stories are stone louvre, The details make the space, marble with wood, marble with rattan, cane laminate, texture laminate, architectural louvres and Kalamkari. The selected films are the revised Hybrid Laminate reel and the Cane Webbing reel. Keep routine greetings, reference sheets, screenshots, source editing packages, raw catalogue assets and busier unselected campaign work outside the public exhibition. Do not automatically add the rest of the Drive archive.

Local optimised artwork and films live under `public/decorama`. Original downloads, the archive inventory and curation records remain outside public assets. Existing Manrope, DM Mono and shared colour tokens remain in use. Local umber `#433c33` and linen `#e7dfd2` come from the supplied campaign artwork and stay scoped to this exhibition.

Carousels and artwork rails support touch scrolling, buttons and keyboard navigation. Material studies have accessible tabs for Cane, Texture and Louvres. The full frame viewer supports keyboard navigation, swipe, Escape and focus restoration. Films load posters first, create players only when chosen and pause the other film when played. Preserve both complete source edits and their audio. Do not invent sales, engagement, media spend, business results, product guarantees, interior design authorship or a Decorama identity mandate.

Dharma approved publication into Digital on 29 December 2026. The public address is `https://moderndaymarketingagency.com/work/decorama-social`, with an entrance in Digital work, the main work index and the sitemap. Preserve the approved production homepage, earlier exhibitions, private pricing, client review routing and unrelated pending work. The production builder is `.codex-build/decorama-production/build-release.mjs`; it adds the approved case entry and media to the current live static deployment and updates the work registry. Keep the normal source route and project registry in `src/main.jsx` for subsequent source builds. The isolated review remains available through `.codex-build/decorama-review/build.mjs` and `https://modern-nf26mshqy-moderdaymarketing.vercel.app/work/decorama-social`.

Use the `dcr-` selector prefix within `.decorama-case`; the earlier `dc-` prefix belongs to Design Commune. On this exhibition, allow the body and root to use horizontal clipping without creating a nested scroll container so the shared navigation stays sticky. On mobile, keep the practice switch within the Back row, clear of headings and artwork. Desktop and mobile checks passed at 1920 by 1080, 1440 by 900, 1024 by 768 and 390 by 844. Both full film durations and the original audio payloads were verified after web optimisation.

Decorama is published on the canonical domain and the equivalent Vercel route. The release preserves the previous homepage HTML and existing exhibition files, adds the two work index entrances and sitemap entry, and serves all fifty four selected media assets locally. Live media responses and film range playback were verified. The primary source commit is `ec6c6b3ae8122b6efb898bba72b0f39cc8b9f71e`. The secondary Sites publication also succeeded, from source commit `1977ff632242e590ff2614cf9c550e96375bbef0`, while retaining its existing homepage and access settings.

## 7N. Vilasa global furniture curation

Vilasa has a custom Digital exhibition at `/work/vilasa-social`, implemented in `src/vilasa-case.jsx`, `src/vilasa-data.js` and its scoped stylesheet. Dharma supplied the Vilasa Drive archive and confirmed that Modern Day handles social media for the global furniture curator. The founder is Manasa Vadepally, identified in the supplied introduction film. The central line is “A world through her eye.”

The story connects the pieces, the perspective and the person behind them. Lead with the strongest artistic creatives: Meet the masterpiece, The Aurelia and The Ripple Table. Follow with Manasa’s introduction, lighting and material studies, global observation and conversations with makers, then practical curation judgment. Preserve the distinction between Modern Day’s social media creative work and the furniture being curated. Do not imply Modern Day designed or manufactured the furniture, established the Vilasa identity or achieved unverified audience or commercial results.

The selected exhibition contains six complete creative series and twenty three frames: Meet the masterpiece (3), The Aurelia (3), The Ripple Table (4), Lights that look like art (5), Material language (4) and How a curator pairs (4). Preserve every supplied frame at its original 4:5 ratio and in authored order. The opening is a triptych on desktop and a swipeable sequence on mobile. A full frame viewer supports keyboard navigation, swipe, Escape and restored focus. Keep source references and unselected archive material outside public assets.

Five complete source films cover Manasa’s introduction, Salone del Mobile in Milan, Curator meets creator in Foshan, different sourcing expertise and the art of curating a space. Preserve their original edits, portrait proportions, subtitles and audio. Load posters first and create players only on request. Starting another film or moving a player offscreen pauses it. The maker film uses its supplied designed cover. Founder stills should show clear, open eyed expressions. Web optimised media lives in `public/vilasa`; source downloads, curation and verification records remain in `output/vilasa-source`.

Use the shared reading hierarchy, Manrope, DM Mono and existing studio colours. Local plum `#5c1734` is sampled from the supplied How a curator pairs artwork and stays scoped to this exhibition. The shared navigation remains sticky, with Back and the practice switch in a compact sticky row beneath it. Keep Digital work and the main work index image free. The isolated release builder is `.codex-build/vilasa-production/build-case.mjs`; production integration must reuse the current production files so the approved homepage, existing exhibitions and unrelated pending work remain intact.

Published on the primary website on 29 December 2026 at `https://moderndaymarketingagency.com/work/vilasa-social`, with Vilasa leading Digital work and included in the main work index and sitemap. All five films are served as 720 by 1280 web copies with complete source durations and unchanged audio. The production addition reuses the existing live files, preserving the homepage and earlier exhibitions. Sites source pushes have a 64 MiB per push limit: transfer media in separate source commits when needed, then build and publish only the complete case study.

## 7J. Social Battery public introduction case study memory

Social Battery has separate Design and Digital exhibitions. `/work/social-battery` retains the identity and packaging story. `/work/social-battery-social` tells the ongoing public introduction through events, first encounters, event films and social content. Both pages link to each other. The Digital case study belongs in the Digital work index and published project registry fallback.

Dharma clarified the launch sequence on 29 December 2026: first take the brand into public through events and social presence, then move into the wider product launch once production is complete. The central line is “First, the people.” State the current phase near the opening and preserve the distinction between existing public activity and a future wider product launch. Do not imply completed production, retail availability, a finished launch, verified commercial results or that every event was organised by Modern Day.

The source material is Dharma’s supplied Social Battery Creatives Drive folder and `https://www.instagram.com/drink_socialbattery/`. Local web assets live in `public/social-battery/social`. Four complete source event films cover court encounters, Run’Rave in Hyderabad, a Bengaluru event and Bengaluru reactions. Preserve their portrait format, original edit and audio. Render posters first and create players only after a visitor chooses to play. Starting another film pauses the previous player.

The full 29 cover family is supplied at `~/Desktop/Social-Battery-Instagram-Covers-Final`, with exact original post links in `Post-Cover-Map.csv`. Prepared assets live in `public/social-battery/social/covers`, and `src/social-battery-content.json` records dimensions, source links and collaboration credit. `scripts/prepare-social-battery-content.py` converts the supplied assets without cropping or changing their content. Preserve the original 9:16 and 4:5 artwork ratios. These are cover designs, including proposed replacements, so do not imply that all supplied designs have already been published on Instagram. Keep the Run’Rave account’s collaboration credited. Assets remain local and do not depend on expiring Instagram media URLs or embeds.

Dharma’s latest cover refinement on 29 December 2026 supersedes the Game Energy opening. Use the supplied smiling “That first sip face” December cover at the top. Keep it as artwork; do not attach a different film to it. The four complete original event films follow with their matching designed covers. Game Energy’s large percentages belong on its event card, not in the hero. Do not repeat Catch the beat, keep the charge in the hero or galleries. The opening copy flows naturally with compact margins, no full screen minimum height, and no duplicate status strip.

Show the wider work in distinct chapters: four event films, five existing campaign films (including the supplied coming soon motion study), six campaign artworks, then the remaining cover designs grouped around people, plans and product stories. Each of the 28 selected cover concepts appears once in the main story, using the supplied December smiling face version for the opening. The three cover groups contain 23 designs; the other five are the opening and four event posters. Campaign films live under the existing `/social-battery/films/` paths, with the local coming soon copy under `/social-battery/social/films/`. Preserve source edits, original audio and native film proportions. All players remain click to play and pause other players when started.

Dharma removed the “Ever feel like your social battery is running low?” creative from the exhibition. Exclude both the original November carousel cover (`november-1.webp`) and its redesigned cover 08 (`08-running-low-carousel.webp`) from the galleries and preparation manifest. Do not restore either variant when refreshing the source archive.

The artwork rails support native scrolling, swipe, keyboard navigation and visible Previous and Next controls. Selecting artwork opens a native dialog with the full uncropped design and its original Instagram post link when available. Escape closes it and restores focus. Keep the supplied concept artwork separate from claims about completed production, public availability or campaign performance.

Local review copies must include the complete `public/social-battery` directory for both linked exhibitions. A preview containing only the new `social` and `logo` directories breaks the existing Design labels, campaign artwork and films. Verify actual image and video responses on both routes before returning a review link. A successful application build alone does not verify those assets.

The approved release is live at `https://moderndaymarketingagency.com/work/social-battery-social` and the equivalent Vercel route. Publication includes the reviewed homepage, About hierarchy and shared inline Back navigation. The production release retains the existing exhibition files, private pricing and client review routing. Live navigation, artwork loading, the nine film controls and the removal of both running low variants were verified. The application source is recorded in commit `4c43be249d0ac59c7db27f9c3d6b54b39771ba68`; production deployment `dpl_9zpCBhyPjNWMCkyANPJ1BFU1ATN9` is ready.

The secondary Site publication also succeeded as version 61 from source commit `2d0e7619ddba7c0c63f61c86e939353044ee8094`, retaining its existing audience. Public project media on the secondary Site is served from the canonical website, preserving range requests without forwarding visitor cookies or authorisation headers.

## 8. Services architecture

### 8.1 Overview routes

- `/services`
- `/services/design`
- `/services/digital`

### 8.2 Design capabilities

- `/services/design/brand-strategy`
- `/services/design/verbal-identity`
- `/services/design/visual-identity`
- `/services/design/experience-rollout`
- `/services/design/governance`

### 8.3 Digital capabilities

- `/services/digital/social-strategy`
- `/services/digital/editorial-systems`
- `/services/digital/content-production`
- `/services/digital/campaigns-advertising`
- `/services/digital/community-intelligence`

Service writing must always connect a capability to a business effect. Make the plain service obvious before using strategic language.

Three.js graphs are allowed on service pages when they make a relationship easier to understand. Do not add them automatically to every page.

---

## 9. About and founder story

Routes:

- `/about`
- `/about/dharma-teja`

Founder positioning:

- Dharma Teja is adventurous, hands on, demanding of the work, and intensely curious.
- Skydiving, skiing, mountains, and exploration are useful evidence of temperament.
- The story should connect adventure to how he thinks and works.
- Do not turn the page into a list of brands.
- Do not invent career milestones or unverifiable achievements.
- Hype should come from specificity and character, not unsupported claims.

Founder images live in `public/images/founder`.

---

## 10. Contact experience

Route: `/contact`

The contact page should feel like the beginning of a working relationship, not a generic lead form. Keep the project brief useful and inviting.

Primary action language:

- Start a conversation
- Build the next one

Do not create pressure through fake urgency, countdowns, or invented capacity claims.

---

## 11. Technical architecture

### 11.1 Stack

| Layer | Technology |
|---|---|
| Build | Vite 6 |
| UI | React 19 |
| Motion | GSAP and ScrollTrigger |
| 3D | Three.js |
| Auth, database, storage | Supabase |
| Primary hosting | Vercel |
| Secondary hosting | OpenAI Sites |

### 11.2 Important files

| File | Responsibility |
|---|---|
| `src/main.jsx` | Router, primary pages, custom case studies, service content, Three.js scenes |
| `src/styles.css` | Global design system and all page styles |
| `src/supabase.js` | Supabase client, public asset helper, case study fetch hook |
| `src/inline-editor.jsx` | Authenticated in page editing toolbar |
| `src/cms.jsx` | Studio login and case study launcher |
| `src/project-catalog.json` | Imported original project data |
| `src/project-copy.js` | Rewritten legacy project summaries and wing assignments |
| `scripts/fetch-project-catalog.mjs` | Imports project catalog from the old site |
| `scripts/seed-supabase.mjs` | Seeds selected cases and uploads images |
| `supabase/migrations/202607310001_case_study_cms.sql` | Database, policies, and storage bucket |
| `public/sitemap.xml` | SEO route listing |
| `index.html` | Global metadata, fonts, social cards, structured data |
| `vercel.json` | SPA rewrite for Vercel |
| `server/index.js` | SPA fallback for Sites |
| `.openai/hosting.json` | Existing Sites project identifier |

### 11.3 Router

Routing is currently handled manually in `src/main.jsx` with `window.location.pathname`. There is no React Router dependency.

When adding a route:

1. Add the page component.
2. Add the exact route in `Router()`.
3. Add `Seo` title, description, and canonical path.
4. Add the route to `public/sitemap.xml` when public.
5. Verify Vercel and Sites SPA fallbacks.
6. Test direct navigation and refresh.

### 11.4 Build chunks

`vite.config.js` separates React, Supabase, motion, and Three.js into manual chunks. Preserve this unless bundle analysis proves a better structure.

---

## 12. Supabase editing model

### 12.1 Product decision

The CMS is not a generic case study builder. New case studies are custom coded.

After an admin signs in at `/studio`, they choose an existing case study and edit it directly on its real page.

### 12.2 Editable projects

- EggBreak
- Eagle Stone
- The Sanctuary
- Ghar Culture
- Helios Stone Social
- Agartha Social

Keep the lists in `src/cms.jsx` and `src/inline-editor.jsx` synchronized.

### 12.3 Editing behavior

- Text with `data-cms-field` becomes content editable after authentication.
- Clicking an image with `data-cms-image` opens image replacement.
- Shift clicking an image marks it for removal.
- Save changes upserts the record by slug.
- Removed gallery entries are filtered before saving.
- Public pages fetch only records with `status = published`.

### 12.4 Database tables

`cms_users`

- Stores the authenticated user IDs allowed to edit.

`case_studies`

- `id`
- `slug`
- `title`
- `category`
- `year`
- `location`
- `summary`
- `brief_title`
- `brief_body`
- `overview_title`
- `overview_body`
- `scope`
- `theme`
- `status`
- `hero_image_path`
- `gallery`
- timestamps

### 12.5 Storage

Bucket: `case-study-images`

- Public read access through public URLs
- Authenticated editor upload, update, and delete policies
- Maximum file size is 10 MB
- Allowed formats are JPEG, PNG, WebP, and AVIF
- Long cache control is used for uploaded assets

### 12.6 Security

- Never expose the Supabase service role key.
- Never place the service role key in a `VITE_` variable.
- The publishable key and project URL live in environment configuration.
- Row level security must remain enabled.
- Editing permission depends on membership in `cms_users`.
- Do not weaken policies to solve an editor bug.

---

## 13. SEO requirements

Every public page must have:

- A unique title
- A useful meta description
- A canonical path
- A sitemap entry
- A clear page heading
- Semantic section structure
- Useful image alt text
- Internal links to the relevant practice and next action

The canonical domain is `https://moderndaymarketingagency.com`, while the Vercel deployment remains available at `https://modern-day.vercel.app`.

Global structured data describes Modern Day as a ProfessionalService in Jubilee Hills, Hyderabad.

Do not keyword stuff. Write for decision makers first.

---

## 14. Motion and interaction

### 14.1 Approved libraries

- Three.js for purposeful spatial systems
- p5.js for the homepage threshold field and similarly restrained generative studies
- GSAP for orchestrated transitions and scroll reveals
- Native CSS transitions for small state changes

### 14.2 Motion principles

- One orchestrated motion idea per section is usually enough.
- Cursor response should be subtle and smooth.
- Hover states must also have keyboard focus states.
- Mobile must not depend on hover.
- Respect `prefers-reduced-motion`.
- Dispose of Three.js geometry, materials, textures, renderers, listeners, and animation frames during cleanup.
- Cap renderer pixel ratio to protect performance.

### 14.3 Performance

- Lazy load below fold images.
- Compress large images.
- Avoid loading project imagery on the homepage.
- Keep Three.js scenes geometrically simple.
- Dynamically import p5.js so it does not increase the initial route bundle.
- Do not add another animation library without a strong reason.

---

## 15. Responsive quality standard

Primary breakpoints in the current stylesheet:

- Desktop above 900 px
- Tablet at 900 px and below
- Mobile at 620 px and below

Required visual checks before publishing:

| Viewport | Purpose |
|---|---|
| 1920 by 1080 | Detect viewport based display type collisions and wide layout gaps |
| 1440 by 900 | Standard desktop composition |
| 1024 by 768 | Tablet and compact laptop behavior |
| 390 by 844 | Current mobile baseline |

At each size confirm:

- No text overlaps any other text.
- No text sits unintentionally over imagery or Three.js geometry.
- Controls remain visible and usable.
- The header and menu fit.
- Large words remain inside their columns.
- Case study captions do not crowd images.
- Horizontal overflow is absent.
- Page sections begin and end cleanly.

---

## 16. Development and deployment

### 16.1 Local commands

```sh
npm install
npm run dev
npm run build
npm run preview
```

Project catalog import:

```sh
npm run fetch:projects
```

Supabase seed:

```sh
npm run seed:cms
```

### 16.2 Environment variables

Required in local and hosting environments:

```text
VITE_SUPABASE_URL
VITE_SUPABASE_PUBLISHABLE_KEY
```

Terminal only for seeding:

```text
SUPABASE_SERVICE_ROLE_KEY
```

Do not place real values in this document or commit them to Git.

### 16.3 Vercel

- Account: `moderdaymarketing`
- Project: `modern-day`
- Production alias: `https://modern-day.vercel.app`
- `.vercel/project.json` contains the local project link.
- `vercel.json` rewrites all routes to `index.html` for the single page application.

### 16.4 OpenAI Sites

- Existing project ID is stored in `.openai/hosting.json`.
- Save and deploy only source that has been committed and pushed to the configured Sites repository.
- Secondary production URL is `https://modern-day-hyderabad.dharmateja29.chatgpt.site`.

### 16.5 Publishing checklist

1. Build locally.
2. Run `git diff --check`.
3. Review desktop and mobile screenshots.
4. Test the exact interaction changed.
5. Test direct route refresh where relevant.
6. Commit only intended files.
7. Deploy to Vercel production.
8. Verify the Vercel alias returns HTTP 200.
9. Push the same commit to the Sites repository.
10. Save and deploy the Sites version.
11. Confirm deployment success.

Do not include unrelated files such as temporary work folders in commits.

---

## 17. Future change process

### Purpose

Keep every new page and change consistent with the Modern Day museum concept, the two practice architecture, and the established technical system.

### Responsibility

| Activity | Responsible | Accountable | Consulted | Informed |
|---|---|---|---|---|
| Creative direction | Codex or assigned designer | Dharma Teja | This playbook and existing pages | Future contributors |
| Copy direction | Codex or writer | Dharma Teja | Current approved copy | Designer and developer |
| Implementation | Codex or developer | Dharma Teja | Existing components and tokens | Future contributors |
| Content truth | Dharma Teja | Dharma Teja | Source material | Codex or writer |
| Deployment | Codex or developer | Dharma Teja | Vercel and Sites configuration | Dharma Teja |

### Standard workflow

```text
Request
  ↓
Identify the real visitor goal
  ↓
Check this playbook and current page patterns
  ↓
Choose the correct wing and route
  ↓
Write the smallest useful story
  ↓
Design one meaningful visual idea
  ↓
Build with existing tokens and components
  ↓
Review desktop and mobile
  ↓
Correct collisions, density, and unclear language
  ↓
Build, commit, deploy, and verify
  ↓
Update this playbook if a new permanent rule was established
```

### Exceptions

| Situation | Response |
|---|---|
| A requested visual conflicts with readability | Preserve readability and explain the tradeoff |
| A new project fits both wings | Choose the wing based on the primary client mandate and clarify the other contribution inside the case study |
| Source information is incomplete | Use restrained copy and mark facts for confirmation rather than inventing details |
| An old project has weak copy | Rewrite it in the current voice before featuring it |
| Mobile becomes too text heavy | Cut secondary copy before shrinking type or stacking dense blocks |
| A Three.js idea has no clear meaning | Remove it or replace it with a simpler visual explanation |
| CMS data is missing | Preserve custom coded fallback content |
| Supabase save fails | Diagnose schema and policy mismatch. Do not weaken security |

---

## 18. Do and do not summary

### Do

- Treat the site as a museum and each case study as an exhibition.
- Make the two practices immediately understandable.
- Build custom case study pages.
- Keep work index pages image free.
- Put project imagery inside the case study.
- Use Three.js only when it communicates meaning.
- Keep text in its own clear area.
- Reduce copy on mobile.
- Use the supplied Modern Day logo.
- Verify every public claim.
- Keep “Choose an entrance.”
- Test at 1920 by 1080 before publishing large display type.
- Update this file when a permanent decision changes.

### Do not

- Do not turn the homepage into a project grid.
- Do not use a generic agency template.
- Do not create a generic CMS form for new case studies.
- Do not put large text over important visuals.
- Do not allow display type to collide with supporting copy.
- Do not use forced interface language.
- Do not restore “Move through the system.”
- Do not overuse hyphens or dash punctuation in visible copy.
- Do not add decorative 3D scenes without meaning.
- Do not expose secret keys.
- Do not fabricate outcomes, clients, or founder achievements.
- Do not make the mobile page a wall of text.

---

## 19. Final review question

Before approving any page, ask:

> Does this feel like a carefully curated Modern Day exhibition, or does it feel like another agency website?

If the answer is “another agency website,” the work is not finished.
