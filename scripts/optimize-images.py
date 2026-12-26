"""Convert raw PNG/JPG images under public/images/ into fast, web-sized WebP files.

Originals are moved safely to ../raw-images-backup/ so Vite never bundles multi-MB PNGs into dist/.
Requires Pillow: pip install pillow
"""

import os
import shutil
from PIL import Image, ImageOps

APP_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC_IMAGES = os.path.join(APP_ROOT, 'public', 'images')
BACKUP_ROOT = os.path.join(os.path.dirname(APP_ROOT), 'raw-images-backup')


def target_width(rel_path: str) -> int:
    low = rel_path.lower()
    if low.startswith('hero.'):
        return 1600
    if any(name in low for name in ('subhojyoti', 'ayan', 'tonmoy')):
        return 900
    if low.startswith('services' + os.sep):
        return 1000
    return 1100


def optimize() -> None:
    converted = 0
    for dirpath, _, files in os.walk(PUBLIC_IMAGES):
        for name in sorted(files):
            if name.lower().endswith('.webp'):
                continue
            src = os.path.join(dirpath, name)
            rel = os.path.relpath(src, PUBLIC_IMAGES)
            bak = os.path.join(BACKUP_ROOT, rel)
            os.makedirs(os.path.dirname(bak), exist_ok=True)
            shutil.copy2(src, bak)

            max_w = target_width(rel)
            with Image.open(src) as im:
                im = ImageOps.exif_transpose(im)
                if im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info):
                    im = im.convert('RGBA')
                else:
                    im = im.convert('RGB')
                w, h = im.size
                if w > max_w:
                    im = im.resize((max_w, round(h * (max_w / w))), Image.Resampling.LANCZOS)
                dst = os.path.splitext(src)[0] + '.webp'
                im.save(dst, 'WEBP', quality=82, method=6)

            os.remove(src)
            converted += 1
            print(f'Optimized {rel} -> {os.path.relpath(dst, PUBLIC_IMAGES)}')

    print(f'Done ({converted} file(s) optimized).')


if __name__ == '__main__':
    optimize()
