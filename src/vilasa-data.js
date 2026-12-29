const frame = (story, order, alt) => ({
  file: `${story}-${String(order).padStart(2, '0')}.webp`, width: 1080, height: 1350, smallWidth: 720, alt
});

export const vilasaStories = [
  { id: 'masterpiece', name: 'Meet the masterpiece', frames: [
    frame('masterpiece', 1, 'Vilasa creative showing the animal and botanical pattern of a sculptural accent chair'),
    frame('masterpiece', 2, 'The complete accent chair with a rounded illustrated back, metal arms and curved legs'),
    frame('masterpiece', 3, 'The Avian Fauna chair presented with the story of its illustrated upholstery and copper finish frame')
  ] },
  { id: 'aurelia', name: 'The Aurelia', frames: [
    frame('aurelia', 1, 'Vilasa Aurelia tables with radial black, white and orange surfaces and gold coloured frames'),
    frame('aurelia', 2, 'A close study of the Aurelia table edge, polished frame and radial surface'),
    frame('aurelia', 3, 'The complete Aurelia nesting tables and their sculptural forms')
  ] },
  { id: 'ripple', name: 'The Ripple Table', frames: [
    frame('ripple', 1, 'Vilasa Ripple coffee table with clustered circular gold surfaces over a black sculptural base'),
    frame('ripple', 2, 'Close detail of the Ripple Table showing textured circular tops and glossy black forms'),
    frame('ripple', 3, 'An overhead view showing the clustered circular composition of the Ripple Table'),
    frame('ripple', 4, 'The complete Ripple Table with the supplied product story on a white background')
  ] },
  { id: 'lighting', name: 'Lights that look like art', frames: [
    frame('lighting', 1, 'Sculptural glass lighting above a warm dining room in a Vilasa social creative'),
    frame('lighting', 2, 'A statement chandelier shown as a sculptural element in an arched interior'),
    frame('lighting', 3, 'An interwoven pendant above a dining table with warm directional light'),
    frame('lighting', 4, 'Two Vilasa lighting details pairing a delicate table lamp with a sculptural pendant'),
    frame('lighting', 5, 'A softly illuminated table lamp closing the Vilasa lighting story')
  ] },
  { id: 'materials', name: 'Material language', frames: [
    frame('materials', 1, 'A Vilasa material study pairing green tufted upholstery with veined stone and metal'),
    frame('materials', 2, 'A quilted upholstered headboard with geometric texture and a construction drawing'),
    frame('materials', 3, 'A sculptural yellow sofa showing how colour and upholstery create texture'),
    frame('materials', 4, 'A colourful wall artwork above a sofa in a Vilasa story about mixing materials')
  ] },
  { id: 'pairing', name: 'How a curator pairs', frames: [
    frame('pairing', 1, 'Manasa observing an illuminated installation in the opening How a curator pairs furniture creative'),
    frame('pairing', 2, 'An overhead living room composition illustrating balance, shapes and proportions'),
    frame('pairing', 3, 'A layered bedroom composition with an upholstered green headboard'),
    frame('pairing', 4, 'A quiet dining composition accompanying the idea Curate, do not coordinate')
  ] }
];

export const vilasaFilms = {
  introduction: { id: 'global-curators', poster: 'global-curators-cover.webp', name: 'A global eye for furniture', duration: '0:30', width: 900, height: 1600, alt: 'Manasa Vadepally in a white outfit introducing global furniture curation' },
  milan: { id: 'milan', poster: 'milan-cover-v2.webp', name: 'From Milan, with perspective', duration: '0:43', width: 900, height: 1600, alt: 'Manasa smiling while exploring material samples at a Milan design exhibition' },
  expertise: { id: 'different-expertise', poster: 'different-expertise-cover-v2.webp', name: 'Different places. Different expertise.', duration: '0:41', width: 900, height: 1600, alt: 'Manasa presenting her perspective on global furniture sourcing' },
  maker: { id: 'curator-meets-creator', poster: 'curator-meets-creator-cover-v2.webp', posterScale: 1.28, posterOrigin: '50% 85%', name: 'Curator meets creator', duration: '0:57', width: 900, height: 1600, alt: 'Manasa in conversation with a furniture maker in the showroom' },
  curation: { id: 'art-of-curating', name: 'The art of curating a space', duration: '0:57', width: 900, height: 1600, alt: 'Manasa in her studio explaining her approach to curating a space' }
};
