"""Prepare the selected Agartha archive without cropping artwork or changing film edits.

Run with a Python environment containing Pillow. Originals live outside public assets
under output/agartha-source/originals; only the curated selection is published.
"""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from io import BytesIO
import json
import subprocess
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'output/agartha-source/originals'
PUBLIC = ROOT / 'public/agartha'
PUBLIC.mkdir(parents=True, exist_ok=True)

STORIES = [
    ('materials', 'Mud. Bamboo. Lime.', 'december/post-6', '6.', 5, [
        'Mud, bamboo and lime introduced through the curves of an Agartha earth home',
        'The texture and tonal variation of a mud wall in the Agartha material story',
        'Exposed bamboo and the rhythm of the roof structure',
        'The soft matte surface of a lime finished wall',
        'An invitation to see the materials at full scale on a site visit']),
    ('outdoor-gym', 'A routine with room to breathe.', 'december/post-3', '3.', 5, [
        'The open sided bamboo and thatch gym in Agartha’s outdoor living carousel',
        'An outdoor training area overlooking a shaded garden',
        'Bamboo roof construction and daylight in the open sided gym',
        'A training routine framed as part of an unhurried weekend',
        'An invitation to explore the gym during an Agartha site visit']),
    ('before-you-choose', 'Before you choose a farmhouse plot.', 'december/post-9', '9.', 5, [
        'A farmhouse framed by a quiet guide to choosing a plot',
        'Check the light, the first prompt in Agartha’s site visit carousel',
        'Walk the approach, a prompt to notice the routes around a home',
        'Make room outdoors, a prompt to imagine the garden and seating',
        'Walk the land before you decide, the closing invitation in the carousel']),
    ('earth-intelligence', 'The intelligence of mud houses.', 'november/25.11', '', 5, [
        'A textured editorial cover introducing the intelligence of mud houses',
        'Hands holding soil in the From Earth to Architecture creative',
        'Earth construction and roof detail in the Built to Last Generations creative',
        'Earthen arches and naturally comfortable interiors in an educational creative',
        'A bamboo and mud home closing the story of building with nature']),
    ('reason-to-pause', 'A reason to pause.', 'november/05.11', '', 6, [
        'Aerial view of earth architecture introducing a reason to pause',
        'The season’s first harvest and fresh fruit growing on the land',
        'Cows grazing in shade in Agartha’s everyday living story',
        'Birdsong and dawn presented through an intimate nature creative',
        'People sharing a meal outside during an Agartha gathering',
        'An earth home and an invitation to find a pause at Agartha'])
]
SINGLES = [
    ('land-unbuilt', 'december/post-7/7.png', 'Leave some land unbuilt. A garden, fruit trees and room for changing seasons.')
]
REPLACEMENT_STORIES = [
    ('weekend-address', 'A home beyond the weekend.', 'october/19.10', 4, 1, [
        'A curved earth home surrounded by trees in Agartha’s weekend address creative',
        'A nest and birds presented as neighbours in the Agartha nature story',
        'Papaya growing on the land in a creative about living with the seasons',
        'Earth homes and a shaded garden close the story of belonging beyond the weekend']),
    ('closer-to-nature', 'Closer to nature.', 'november/13.11', 5, 2, [
        'An earth home framed by trees introduces a life closer to nature',
        'The farm plot and custom farmhouse proposition in Agartha’s social carousel',
        'Edible landscapes, a pool, clubhouse and outdoor gym presented as one estate experience',
        'Close enough to be part of your routine. A mapped route through the forest connects Agartha to Hyderabad.',
        'A shaded path and an invitation to walk the Agartha land'])
]
FILMS = [
    ('a-reason-to-slow-down', 'A reason to slow down.', 'november/engagementreel/Engagement-reel.mp4', 1.5, 'Bamboo architecture and the landscape at Agartha'),
    ('room-to-breathe', 'Room to breathe.', 'november/engagementreel3/Engagement reel 4.mp4', 11, 'A gathering in the shade of trees at Agartha'),
    ('a-sense-of-scale', 'A sense of scale.', 'november/engagementreel4/engagement-reel-3.mp4', 1.2, 'Aerial view of the landscape in the Agartha scale story'),
    ('making-with-nature', 'Making with nature.', 'october/tinctoriaworkshopfulllengthreel/Tinctoria workshop reel.mp4', 54.5, 'Botanical prints on fabric with the original Agartha mark at the close of the workshop film'),
    ('curiosity-outside', 'Curiosity, outside.', 'november/engagementreel2/engagement-reel-2.mp4', 19, 'Children exploring the garden during a creative day at Agartha'),
    ('an-invitation-to-the-land', 'An invitation to the land.', 'november/salesorientedvideo/Agartha November sales video.mp4', 5, 'An aerial view of Agartha and its bamboo gathering pavilion')
]
COVERS = {
    'a-reason-to-slow-down': SOURCE.parent / 'instagram-covers/f516a9fdb177b3e8.jpg',
    'room-to-breathe': SOURCE.parent / 'instagram-covers/1aae1af7b79be462.jpg',
    'a-sense-of-scale': SOURCE.parent / 'instagram-covers/7d9216fd7ffc5ccb.jpg',
    'curiosity-outside': SOURCE / 'november/engagementreel2/thumbnail.jpg',
    'an-invitation-to-the-land': SOURCE.parent / 'instagram-covers/53a1da777d7493eb.jpg'
}

def artwork(source, name, alt, slot=None):
    with Image.open(source) as original:
        image = ImageOps.exif_transpose(original).convert('RGB')
        width, height = image.size
        image.save(PUBLIC / f'{name}.webp', quality=90, method=6)
        small = image.copy()
        small.thumbnail((640, 640 * height / width))
        small.save(PUBLIC / f'{name}-small.webp', quality=85, method=6)
    return {'slot': len(gallery) if slot is None else slot, 'path': f'/agartha/{name}.webp', 'alt': alt, 'width': width, 'height': height, 'smallWidth': small.width}

gallery = []
singles = {}
for name, path, alt in SINGLES:
    singles[name] = len(gallery)
    gallery.append(artwork(SOURCE / path, name, alt))
# Preserve the original positions of all other frames. The two replaced covers
# occupy their former slots; the remaining frames of each new story follow later.
gallery.extend([None, None])
stories = []
for key, name, folder, prefix, count, alts in STORIES:
    indices = []
    for index in range(count):
        indices.append(len(gallery))
        gallery.append(artwork(SOURCE / folder / f'{prefix}{index + 1}.png', f'{key}-{index + 1:02}', alts[index]))
    stories.append({'id': key, 'name': name, 'frames': indices})
for key, name, folder, count, cover_slot, alts in REPLACEMENT_STORIES:
    indices = []
    for index in range(count):
        slot = cover_slot if index == 0 else len(gallery)
        frame = artwork(SOURCE / folder / f'{index + 1}.png', f'{key}-{index + 1:02}', alts[index], slot)
        indices.append(slot)
        if index == 0:
            gallery[slot] = frame
        else:
            gallery.append(frame)
    stories.append({'id': key, 'name': name, 'frames': indices})

def film(item):
    key, name, source, at, alt = item
    source = SOURCE / source
    metadata = json.loads(subprocess.check_output(['ffprobe', '-v', 'error', '-show_format', '-show_streams', '-of', 'json', str(source)]))
    video = next(stream for stream in metadata['streams'] if stream['codec_type'] == 'video')
    duration = float(metadata['format']['duration'])
    target = PUBLIC / f'{key}.mp4'
    if not target.exists():
        subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-i', str(source), '-map', '0:v:0', '-map', '0:a?', '-vf', 'scale=900:-2', '-c:v', 'libx264', '-preset', 'medium', '-crf', '23', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-movflags', '+faststart', str(target)], check=True)
    poster_name = f'{key}-cover-02.webp'
    if key in COVERS:
        with Image.open(COVERS[key]) as image:
            poster_width, poster_height = image.size
            image.save(PUBLIC / poster_name, lossless=True, method=6)
    else:
        poster = subprocess.check_output(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-ss', str(at), '-i', str(source), '-frames:v', '1', '-vf', 'scale=900:-2', '-f', 'image2pipe', '-c:v', 'png', '-'])
        with Image.open(BytesIO(poster)) as image:
            poster_width, poster_height = image.size
            image.save(PUBLIC / poster_name, quality=92, method=6)
    print(f'Prepared {key}', flush=True)
    cover_alt = {
        'a-reason-to-slow-down': 'Agartha’s published architectural reel cover with a centred brand mark',
        'room-to-breathe': 'A bird among green leaves on Agartha’s published nature reel cover',
        'a-sense-of-scale': 'Agartha’s landscape and pavilion on its published aerial reel cover',
        'curiosity-outside': 'A child observing flowers on the supplied Agartha workshop cover',
        'an-invitation-to-the-land': 'A green approach through Agartha on its published invitation reel cover'
    }.get(key, alt)
    return {'id': key, 'name': name, 'width': 900, 'height': round(900 * video['height'] / video['width']), 'poster': poster_name, 'posterWidth': poster_width, 'posterHeight': poster_height, 'duration': f'{int(duration) // 60}:{int(duration) % 60:02}', 'seconds': duration, 'alt': cover_alt}

with ThreadPoolExecutor(max_workers=2) as pool:
    films = list(pool.map(film, FILMS))
data = {'gallery': gallery, 'singles': singles, 'stories': stories, 'films': films}
(ROOT / 'src/agartha-content.json').write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
for name in ['longer-lunch', 'longer-lunch-small', 'view-starts', 'view-starts-small'] + [item[0] for item in FILMS]:
    (PUBLIC / f'{name}.webp').unlink(missing_ok=True)
print(f'{len(gallery)} complete artwork frames, {len(stories)} carousels, {len(films)} complete films.')
