from pathlib import Path

from PIL import Image, ImageStat


ROOT = Path(__file__).resolve().parents[1] / "public" / "images" / "posters"


def main() -> None:
    for source in ROOT.glob("*.png"):
        image = Image.open(source).convert("RGB")
        stat = ImageStat.Stat(image.resize((32, 32)))
        mean = sum(stat.mean) / 3
        if mean < 4:
            print(f"warning: dark poster {source.name}")
        destination = source.with_suffix(".jpg")
        image.save(destination, quality=86, optimize=True, progressive=True)
        source.unlink()
        print(destination.name)


if __name__ == "__main__":
    main()
