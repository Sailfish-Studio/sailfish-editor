"""生成 Sailfish Studio 的图标。

形状不是手画的贝塞尔，而是 Lamé 超椭圆（squircle）：
    |x/a|^n + |y/b|^n = 1
取 n = 3.4 —— 曲率连续、比圆角矩形更圆润，接近 iOS 图标的连续曲率轮廓。
路径按等角采样成多边形（8192 段），所以没有手工控制点带来的曲率突变。

鱼形是品牌符号，存在 static/images/icon-fish.png（白色 + alpha）。
输出：512.png、192.png、apple-touch-icon.png、favicon.ico（多尺寸）。

用法（需要 Pillow）：
    python3 scripts/generate-icons.py
"""

from __future__ import annotations

import math
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
STATIC = ROOT / 'static'
IMAGES = STATIC / 'images'

SUPERELLIPSE_N = 3.4
SAMPLES = 8192
BASE = 2048  # 以 2048 渲染再降采样，边缘更干净
TOP = (59, 158, 255)      # #3B9EFF
BOTTOM = (30, 127, 224)   # #1E7FE0


def superellipse_points(n: float, samples: int = SAMPLES):
    for i in range(samples):
        t = 2.0 * math.pi * i / samples
        c, s = math.cos(t), math.sin(t)
        yield (
            math.copysign(abs(c) ** (2.0 / n), c),
            math.copysign(abs(s) ** (2.0 / n), s)
        )


def build_background(size: int = BASE) -> Image.Image:
    gradient = Image.new('RGB', (1, size))
    for y in range(size):
        f = y / (size - 1)
        gradient.putpixel((0, y), tuple(
            round(TOP[i] + (BOTTOM[i] - TOP[i]) * f) for i in range(3)
        ))
    background = gradient.resize((size, size))

    mask = Image.new('L', (size, size), 0)
    draw = ImageDraw.Draw(mask)
    radius = size / 2.0
    draw.polygon(
        [(radius + x * radius, radius + y * radius) for x, y in superellipse_points(SUPERELLIPSE_N)],
        fill=255
    )

    canvas = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    canvas.paste(background, (0, 0), mask)
    return canvas


def main() -> None:
    canvas = build_background()
    fish = Image.open(IMAGES / 'icon-fish.png').resize((BASE, BASE), Image.LANCZOS)
    canvas.alpha_composite(fish)

    icon = canvas.resize((512, 512), Image.LANCZOS)
    icon.save(IMAGES / '512.png')
    icon.resize((192, 192), Image.LANCZOS).save(IMAGES / '192.png')
    icon.resize((180, 180), Image.LANCZOS).save(IMAGES / 'apple-touch-icon.png')
    icon.save(STATIC / 'favicon.ico', sizes=[
        (16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)
    ])
    print('icons written to', IMAGES)


if __name__ == '__main__':
    main()
