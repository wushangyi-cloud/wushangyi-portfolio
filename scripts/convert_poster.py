from pathlib import Path
import sys

from PIL import Image, ImageOps


source = Path(sys.argv[1])
target = Path(sys.argv[2])

with Image.open(source) as image:
    rgb = ImageOps.exif_transpose(image).convert("RGB")
    rgb.save(target, "JPEG", quality=88, optimize=True, progressive=True)
