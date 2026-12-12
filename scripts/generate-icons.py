"""Sailfish Studio 图标生成器。

同一只鱼（static/images/icon-fish.png，第一版造型 + 轻微切角）输出两种形态：

需要底板（with base）：
  - 512.png / 192.png           应用图标，超椭圆底板（PWA any）
  - maskable-512.png            PWA maskable：整块铺满，内容留安全区
  - apple-touch-icon.png        iOS：不透明方底（系统自己会切圆角）
  - favicon.ico                 浏览器标签页：带底板，小尺寸下才认得出来

不需要底板（transparent）：
  - icon-mark-blue.png          纯标识（品牌蓝），透明底，用于浅色界面/文档页头
  - icon-mark-white.png         纯标识（白色），透明底，用于深色/品牌蓝底

底板形状：Lamé 超椭圆 |x/a|^n + |y/b|^n = 1，n = 3.4，曲率连续。
布局：鱼按第一版比例（宽 = 画布 × 388/512）放大，水平垂直居中。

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
BASE = 2048
TOP = (59, 158, 255)      # #3B9EFF
BOTTOM = (30, 127, 224)   # #1E7FE0

FISH_WIDTH_RATIO = 388 / 512          # 应用图标：与第一版一致
MASKABLE_WIDTH_RATIO = 0.62           # maskable：留安全区
APPLE_WIDTH_RATIO = 0.70              # iOS：内容别贴边
MARK_PADDING_RATIO = 0.06             # 纯标识：四周留白


def superellipse_points(n: float, samples: int = SAMPLES):
    for i in range(samples):
        t = 2.0 * math.pi * i / samples
        c, s = math.cos(t), math.sin(t)
        yield (
            math.copysign(abs(c) ** (2.0 / n), c),
            math.copysign(abs(s) ** (2.0 / n), s)
        )


def gradient(size: int) -> Image.Image:
    image = Image.new('RGB', (1, size))
    for y in range(size):
        f = y / (size - 1)
        image.putpixel((0, y), tuple(
            round(TOP[i] + (BOTTOM[i] - TOP[i]) * f) for i in range(3)
        ))
    return image.resize((size, size))


def squircle_plate(size: int) -> Image.Image:
    """超椭圆底板（四角透明）。"""
    bg = gradient(size)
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


def solid_plate(size: int) -> Image.Image:
    """整块底板（不透明），用于 maskable / iOS。"""
    canvas = gradient(size).convert('RGBA')
    return canvas


def load_fish():
    fish = Image.open(IMAGES / 'icon-fish.png').convert('RGBA')
    bbox = fish.getbbox()
    return fish.crop(bbox) if bbox else fish


def with_fish(plate: Image.Image, fish: Image.Image, ratio: float) -> Image.Image:
    size = plate.size[0]
    width = round(size * ratio)
    height = round(fish.height * width / fish.width)
    resized = fish.resize((width, height), Image.LANCZOS)
    x = (size - width) // 2
    y = (size - height) // 2
    plate.alpha_composite(resized, (x, y))
    return plate


def main() -> None:
    fish = load_fish()

    # 需要底板
    app_icon = with_fish(squircle_plate(BASE), fish, FISH_WIDTH_RATIO)
    master = app_icon.resize((512, 512), Image.LANCZOS)
    master.save(IMAGES / '512.png')
    master.resize((192, 192), Image.LANCZOS).save(IMAGES / '192.png')
    master.save(STATIC / 'favicon.ico', sizes=[
        (16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)
    ])

    # PWA maskable：整块背景 + 安全区内容
    maskable = with_fish(solid_plate(BASE), fish, MASKABLE_WIDTH_RATIO)
    maskable.resize((512, 512), Image.LANCZOS).save(IMAGES / 'maskable-512.png')

    # iOS：不透明方底
    apple = with_fish(solid_plate(BASE), fish, APPLE_WIDTH_RATIO)
    apple.resize((180, 180), Image.LANCZOS).save(IMAGES / 'apple-touch-icon.png')

    # 不需要底板：纯标识，两种颜色对应不同底色
    mark_size = BASE
    padded = round(mark_size * (1 - MARK_PADDING_RATIO * 2))
    for color, name in (((255, 255, 255), 'icon-mark-white.png'),
                        ((30, 127, 224), 'icon-mark-blue.png')):
        mark = Image.new('RGBA', (mark_size, mark_size), (0, 0, 0, 0))
        tinted = Image.new('RGBA', fish.size, color + (255,))
        tinted.putalpha(fish.getchannel('A'))
        with_fish(mark, tinted, padded / mark_size)
        mark.resize((512, 512), Image.LANCZOS).save(IMAGES / name)

    print('icons written to', IMAGES)


if __name__ == '__main__':
    main()
