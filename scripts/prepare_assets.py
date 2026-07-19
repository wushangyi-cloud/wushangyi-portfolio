from __future__ import annotations

import json
import shutil
from pathlib import Path

import pypdfium2 as pdfium
from PIL import Image


PROJECT = Path(__file__).resolve().parents[1]
PUBLIC = PROJECT / "public"
SOURCE_ROOT = Path(r"C:\Users\Administrator\Desktop\部分作品小样")
RESUME = Path(r"C:\Users\Administrator\Desktop\2026简历.pdf")

WORKS = [
    {"slug": "shan-ying", "relative": r"AIGC\AI剧\山鹰-13.mp4", "ratio": 0.35, "wait_ms": 1800},
    {"slug": "test-commercial", "relative": r"AIGC\测试广告.mp4", "ratio": 0.35, "wait_ms": 1800, "playable": True},
    {"slug": "test-film", "relative": r"AIGC\测试短片.mp4", "ratio": 0.50, "wait_ms": 1800},
    {"slug": "evil-woman", "relative": r"AIGC\AI剧\下沉剧\恶女-01.mp4", "ratio": 0.50, "wait_ms": 1800},
    {"slug": "chosen-one", "relative": r"AIGC\AI剧\The Chosen One-EP01.mp4", "ratio": 0.35, "wait_ms": 1800},
    {"slug": "stranger", "relative": r"实拍\微电影\陌生人Ⅰ.mp4", "ratio": 0.35, "wait_ms": 2200},
    {"slug": "life-has-seasons", "relative": r"实拍\宣传片\人生有期·乐分易（长版）.mp4", "ratio": 0.00, "wait_ms": 6000},
    {"slug": "smile-red", "relative": r"AIGC\信息流\半个微笑（红）.mp4", "ratio": 0.35, "wait_ms": 1600},
    {"slug": "gh10", "relative": r"实拍\3C电商视频\GH10耳机.mp4", "ratio": 0.35, "wait_ms": 1600, "playable": True},
    {"slug": "birdnest", "relative": r"实拍\广告\“一片爱鲜炖燕窝”产品印象短片.mp4", "ratio": 0.70, "wait_ms": 2200, "playable": True},
    {"slug": "chuunibyou", "relative": r"AIGC\AI剧\下沉剧\中二病-01.mp4", "ratio": 0.50, "wait_ms": 1800},
    {"slug": "kevlar", "relative": r"AIGC\信息流\凯芙拉.mp4", "ratio": 0.50, "wait_ms": 1600},
]


def ensure_dirs() -> None:
    for folder in (
        PUBLIC / "images" / "posters",
        PUBLIC / "media",
        PUBLIC / "files",
        PROJECT / "scripts" / "generated",
    ):
        folder.mkdir(parents=True, exist_ok=True)


def prepare_profile() -> None:
    document = pdfium.PdfDocument(str(RESUME))
    page = document[0]
    rendered = page.render(scale=2.5).to_pil().convert("RGB")
    width, height = rendered.size
    crop = rendered.crop(
        (
            int(width * 0.095),
            int(height * 0.018),
            int(width * 0.255),
            int(height * 0.155),
        )
    )
    crop = crop.resize((760, 920), Image.Resampling.LANCZOS)
    crop.save(PUBLIC / "images" / "profile.jpg", quality=92, optimize=True)


def prepare_manifest() -> None:
    manifest = []
    for item in WORKS:
        source = SOURCE_ROOT / item["relative"]
        if not source.exists():
            raise FileNotFoundError(source)
        manifest.append(
            {
                "slug": item["slug"],
                "source_path": str(source),
                "sample_ratio": item["ratio"],
                "wait_ms": item["wait_ms"],
            }
        )
        if item.get("playable"):
            shutil.copy2(source, PUBLIC / "media" / f"{item['slug']}.mp4")

    (PROJECT / "scripts" / "generated" / "poster-manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2),
        encoding="utf-8-sig",
    )


def main() -> None:
    ensure_dirs()
    prepare_profile()
    prepare_manifest()
    shutil.copy2(RESUME, PUBLIC / "files" / "resume-2026.pdf")
    print("assets prepared")


if __name__ == "__main__":
    main()
