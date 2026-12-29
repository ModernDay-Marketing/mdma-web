"""Prepare the supplied cover family and existing campaign artwork for the website."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import csv
import json
import shutil
import struct
import subprocess

root = Path(__file__).resolve().parents[1]
source = Path.home() / 'Desktop/Social-Battery-Instagram-Covers-Final'
target = root / 'public/social-battery/social/covers'
target.mkdir(parents=True, exist_ok=True)

def dimensions(path):
    with path.open('rb') as file:
        return struct.unpack('>II', file.read(24)[16:24])

def prepare(row):
    original = source / row['Cover filename']
    output = target / (original.stem.lower() + '.webp')
    if not output.exists() or output.stat().st_mtime < original.stat().st_mtime:
        subprocess.run(['cwebp', '-quiet', '-q', '94', '-m', '6', str(original), '-o', str(output)], check=True)
    width, height = dimensions(original)
    position = int(row['Profile position (newest first)'])
    title = original.stem.split('-', 1)[1].replace('-', ' ').capitalize()
    title = {9: 'ENE Day plot twist', 20: 'Game energy', 26: 'What’s in the battery?'}.get(position, title)
    return {
        'id': position,
        'title': title,
        'src': '/social-battery/social/covers/' + output.name,
        'width': width,
        'height': height,
        'link': row['Existing post URL'],
        'collaboration': row['Format'] == 'Collaborative Reel',
    }

with (source / 'Post-Cover-Map.csv').open(encoding='utf-8-sig', newline='') as file:
    rows = [row for row in csv.DictReader(file) if int(row['Profile position (newest first)']) != 8]
with ThreadPoolExecutor(max_workers=4) as pool:
    covers = list(pool.map(prepare, rows))

campaign = root / 'public/social-battery/social/campaign'
campaign.mkdir(exist_ok=True)
campaign_artwork = []
for name in ['just-show-up', 'dont-kill-the-plan', 'exit-status', 'clean-caffeine']:
    original = root / f'public/social-battery/campaign/{name}.png'
    output = campaign / (name + '.webp')
    if not output.exists():
        subprocess.run(['cwebp', '-quiet', '-q', '94', '-m', '6', '-resize', '1080', '0', str(original), '-o', str(output)], check=True)
    title = 'Don’t kill the plan' if name == 'dont-kill-the-plan' else name.replace('-', ' ').capitalize()
    campaign_artwork.append({'title': title, 'src': '/social-battery/social/campaign/' + output.name})

for number, title in [(2, 'One more game'), (4, 'Orange and cream')]:
    original = root / f'work/social-battery-source/november-carousel-{number}-cover.png'
    output = campaign / f'november-{number}.webp'
    if not output.exists():
        subprocess.run(['cwebp', '-quiet', '-q', '94', '-m', '6', '-resize', '1080', '0', str(original), '-o', str(output)], check=True)
    campaign_artwork.append({'title': title, 'src': '/social-battery/social/campaign/' + output.name})

for item in campaign_artwork:
    output = root / 'public' / item['src'].lstrip('/')
    info = json.loads(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'stream=width,height', '-of', 'json', str(output)]))['streams'][0]
    item.update({'width': info['width'], 'height': info['height']})
(root / 'src/social-battery-content.json').write_text(json.dumps({'covers': covers, 'campaign': campaign_artwork}, indent=2) + '\n')

motion_source = Path.home() / 'Documents/Codex/2026-10-30/referenced-chatgpt-conversation-this-is-an/outputs'
shutil.copy2(motion_source / 'social-battery-final-instagram.mp4', root / 'public/social-battery/social/films/coming-soon.mp4')
subprocess.run(['cwebp', '-quiet', '-q', '94', '-m', '6', '-resize', '1080', '0', str(motion_source / 'social-battery-final-poster-4k.png'), '-o', str(campaign / 'coming-soon.webp')], check=True)
print(f'Prepared {len(covers)} complete covers, {len(campaign_artwork)} campaign artworks and the existing coming soon film.')
