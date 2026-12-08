"""Optional evidence sheets; requires Pillow. Run after phase3-observe.mjs."""
import os
from pathlib import Path
from PIL import Image, ImageDraw

root = Path(os.environ.get('PHASE3_ROOT', '/workspace/starlynk-quality-phase3')) / 'screenshots'
ids = ['btn-01', 'btn-04', 'txt-04', 'txt-05', 'bg-06', 'card-01', 'load-01', 'int-01', 'cmp-03']
for group in range(3):
    canvas = Image.new('RGB', (1424, 1170), (32, 32, 32))
    draw = ImageDraw.Draw(canvas)
    for row, component in enumerate(ids[group * 3:group * 3 + 3]):
        for column, kind in enumerate(['official', 'restored']):
            file = root / f'{component}-{kind}-reduced.png'
            canvas.paste(Image.open(file).convert('RGB'), (column * 712, row * 390 + 26))
            draw.text((column * 712 + 10, row * 390 + 6), f'{component} {kind} / reduced motion', fill='white')
    canvas.save(root / f'comparison-{group + 1}.png')
