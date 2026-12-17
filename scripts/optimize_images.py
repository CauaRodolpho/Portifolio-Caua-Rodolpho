"""Gera variantes WebP responsivas da cena e dos mockups de projetos.

Uso: python3 scripts/optimize_images.py
"""

from pathlib import Path

from PIL import Image

PUBLIC = Path(__file__).resolve().parent.parent / "public"
PROJECT_WIDTHS = (800, 1280, 1920)
SCENE = {
    "aincrad-enhanced.png": (960, 1672),
    "character.png": (512, 1024),
}


def save(image: Image.Image, width: int, target: Path, quality: int = 80) -> None:
    height = round(image.height * width / image.width)
    resized = image if image.width == width else image.resize((width, height), Image.LANCZOS)
    resized.save(target, "WEBP", quality=quality, method=6)
    print(f"{target.relative_to(PUBLIC)}  {target.stat().st_size // 1024} KB")


def main() -> None:
    for source in sorted((PUBLIC / "projects" / "4k").glob("*.webp")):
        image = Image.open(source)
        out_dir = PUBLIC / "projects" / "sizes"
        out_dir.mkdir(exist_ok=True)
        for width in PROJECT_WIDTHS:
            save(image, width, out_dir / f"{source.stem}-{width}.webp")

    for name, widths in SCENE.items():
        image = Image.open(PUBLIC.parent / "assets" / "scene" / name)
        for width in widths:
            save(image, width, PUBLIC / "scene" / f"{Path(name).stem}-{width}.webp", quality=82)


if __name__ == "__main__":
    main()
