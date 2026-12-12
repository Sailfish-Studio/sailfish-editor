"""Sailfish Studio 图标生成器。

- 外框：Lamé 超椭圆 |x/a|^n + |y/b|^n = 1（n = 3.4，曲率连续，比圆角矩形更圆润）
- 旗鱼：品牌符号，单独存为 static/images/icon-fish.png（白色 + alpha），
  轮廓经过 Chaikin 切角平滑处理，转角连续。
- 布局：按黄金分割 φ = (1+√5)/2 定尺寸，鱼在画布中水平/垂直都居中
    鱼宽 = 画布 / φ            （61.8%）
- 渲染：以 2048 合成后 LANCZOS 降采样，输出 512/192/180 与多尺寸 favicon.ico。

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

PHI = (1 + math.sqrt(5)) / 2
SUPERELLIPSE_N = 3.4
SAMPLES = 8192
BASE = 2048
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


def background(size: int = BASE) -> Image.Image:
    gradient = Image.new('RGB', (1, size))
    for y in range(size):
        f = y / (size - 1)
        gradient.putpixel((0, y), tuple(
            round(TOP[i] + (BOTTOM[i] - TOP[i]) * f) for i in range(3)
        ))
    bg = gradient.resize((size, size))

    mask = Image.new('L', (size, size), 0)
    draw = ImageDraw.Draw(mask)
    radius = size / 2.0
    draw.polygon(
        [(radius + x * radius, radius + y * radius) for x, y in superellipse_points(SUPERELLIPSE_N)],
        fill=255
    )

    canvas = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    canvas.paste(bg, (0, 0), mask)
    return canvas


def compose(size: int = 512) -> Image.Image:
    canvas = background(BASE)
    fish = Image.open(IMAGES / 'icon-fish.png').convert('RGBA')
    # 裁到鱼的实际边界，这样“鱼宽 = 画布/φ”才是真的鱼宽
    bbox = fish.getbbox()
    if bbox:
        fish = fish.crop(bbox)

    # 黄金分割定尺寸：鱼宽 = 画布 / φ；位置严格居中
    fish_width = int(BASE / PHI)
    fish_height = round(fish.height * fish_width / fish.width)
    fish = fish.resize((fish_width, fish_height), Image.LANCZOS)

    x = (BASE - fish_width) // 2
    y = (BASE - fish_height) // 2
    canvas.alpha_composite(fish, (x, y))
    return canvas.resize((size, size), Image.LANCZOS)


def main() -> None:
    master = compose(512)
    master.save(IMAGES / '512.png')
    master.resize((192, 192), Image.LANCZOS).save(IMAGES / '192.png')
    master.resize((180, 180), Image.LANCZOS).save(IMAGES / 'apple-touch-icon.png')
    master.save(STATIC / 'favicon.ico', sizes=[
        (16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)
    ])
    print('icons written to', IMAGES)


if __name__ == '__main__':
    main()
