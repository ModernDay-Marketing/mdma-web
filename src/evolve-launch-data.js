const frame = (post, slide, alt) => ({
  id: `post-${String(post).padStart(2, '0')}-${String(slide).padStart(2, '0')}`,
  alt,
  width: post <= 6 ? 1800 : 1080,
  height: post <= 6 ? 2250 : 1350
});

export const launchPosts = [
  { id: 1, title: 'Connectivity', frames: [
    'A winding illustrated road through trees introduces Evolve’s connectivity story',
    'The companion connectivity frame brings the destinations and journey times into one clear hierarchy'
  ] },
  { id: 2, title: 'The overview', frames: [
    'A leaf and fingerprint become one image on the Evolve overview cover',
    'The original Evolve Phase 1 site plan, with its plot arrangement and Gummadavelli location'
  ] },
  { id: 3, title: 'Space to grow', frames: [
    'Terraced architectural forms, trees and a winding path illustrate Space that Grows',
    'Three illustrated propositions explain the open layout, long term vision and farm ready infrastructure'
  ] },
  { id: 4, title: 'The city, moving south', frames: [
    'An illustrated city grows into a tree beneath The city is moving south, Evolve is already there',
    'The second launch frame introduces the Future City context through a restrained typographic story',
    'The next frame connects the wider city story to Gummadavelli',
    'The site plan closes the city story with an invitation to ask for more information'
  ] },
  { id: 5, title: 'A different perspective', frames: [
    'Flat versus plot: line drawings contrast an apartment interior with open land',
    'The comparison continues in two clear columns on the original campaign artwork',
    'The Evolve by Dsquare lockup closes the comparison with a direct message invitation'
  ] },
  { id: 6, title: 'Getting there', frames: [
    'An illustrated car, Hyderabad map and Evolve location introduce the journey story',
    'A car follows the illustrated route from Nagarjuna Sagar Road to Evolve',
    'The next route connects the Future City context to Evolve',
    'The airport route completes the mapped journey sequence',
    'The Evolve by Dsquare lockup and a direct invitation to request the live location pin'
  ] },
  { id: 7, title: 'The questions', frames: [
    'A search field introduces Frequently Asked Questions against a misty forest background',
    'The location question receives a conversational answer and an illustrated city map',
    'Questions about expansion and the choice of land are answered in paired search panels',
    'A question about visiting the site becomes an invitation to see the land in person'
  ] },
  { id: 8, title: 'The scale', frames: [
    'The original site plan introduces the choice of scale inside Evolve',
    'A proportional square makes the quarter acre option visible',
    'A larger square gives the half acre option a clear visual comparison',
    'Botanical line drawings close the scale story with a choice between the two options'
  ] },
  { id: 9, title: 'A longer view', frames: [
    'An illustrated road and trees introduce the Roots that appreciate campaign story',
    'The second frame develops the campaign’s story of land and generations',
    'A footprint illustration turns the story towards an invitation to visit'
  ] },
  { id: 10, title: 'The invitation', frames: [
    'A site plan and a direct message invitation bring the Phase 1 conversation into focus'
  ] },
  { id: 11, title: 'People before plots', frames: [
    'Botanical and architectural line drawings support Trust built before it is asked for',
    'The companion frame invites people to walk the land, meet the team and ask questions'
  ] },
  { id: 12, title: 'The distance is short', frames: [
    'A map locates Evolve in the south of Hyderabad above The distance is short',
    'A misty forest and botanical drawings carry the invitation to experience the place'
  ] },
  { id: 13, title: 'A front row seat', frames: [
    'An illustrated car, route and feather mark introduce a front row seat to what is coming',
    'Contour lines close the final supplied launch story with a direct message invitation'
  ] }
].map(post => ({ ...post, frames: post.frames.map((alt, i) => frame(post.id, i + 1, alt)) }));

export const launchFrames = launchPosts.flatMap(post => post.frames.map((item, index) => ({
  ...item, post: post.id, title: post.title, slide: index + 1, count: post.frames.length
})));

export const launchImage = (id, small = false) => `/evolve-launch/${id}${small ? '-small' : ''}.webp`;
