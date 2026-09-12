#!/usr/bin/env python3
"""
generate-brand-assets — regenerates the favicon set, the share card and the
right-sized logo variants.

Unlike the Loggie site, Omnituum's mark is good and stays exactly as it is.
The atom is the brand; nothing here redraws it. What this fixes is how it is
delivered:

  * The favicon washed out to an unreadable pale smear on a light tab strip,
    because the mark sits on transparency and its orbital rings are thin. The
    icons now carry a dark rounded tile, so the same mark holds contrast on
    both light and dark chrome.
  * The share card was 800x418 — under the 1200x630 that Open Graph, Twitter
    and LinkedIn all expect — so every platform upscaled it and it arrived
    soft. It was also a bare logo: a wasted impression for a B2B site whose
    whole problem is answering "why should I care?"
  * The card carried NO not-FIPS-validated disclaimer. CLAIM_GUARDRAILS.md §1
    requires it on every customer-facing asset, and a link-share card is one.
    That was a compliance gap, not a design preference.
  * Several assets were served at many times their rendered size — the navbar
    logo alone was a 186 KB, 1121px-wide PNG displayed 20 pixels tall.

Run:  python3 scripts/generate-brand-assets.py
"""

from __future__ import annotations

import math
import os
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
BRAND = ROOT / "brand"

# ── Tokens, copied from tailwind.config.js. Do not invent values here. ───────
OMNI_BLACK = (5, 5, 7)        # omni-black  #050507
OMNI_DARK = (12, 12, 18)      # omni-dark   #0c0c12
OMNI_VIOLET = (109, 40, 217)  # omni-violet #6d28d9
OMNI_INDIGO = (79, 70, 229)   # omni-indigo #4f46e5
OMNI_TEAL = (13, 148, 136)    # omni-teal   #0d9488
WHITE = (255, 255, 255)
GRAY_300 = (209, 213, 219)
GRAY_400 = (156, 163, 175)

FONT_BOLD = "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf"
FONT_REG = "/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf"
FONT_MONO = "/usr/share/fonts/truetype/liberation/LiberationMono-Regular.ttf"

# The atom, alone and on transparency. This is the brand mark and the only
# source of it — everything below scales this rather than redrawing it.
MARK_SRC = BRAND / "omnituum-mark.png"

# Required on every customer-facing asset by CLAIM_GUARDRAILS.md §1. FIPS 203
# and 204 standardize ALGORITHMS; validation certifies an IMPLEMENTATION via
# the CMVP, and implementing a standardized algorithm confers no validation
# status whatsoever.
DISCLAIMER = "Standardized in FIPS 203/204  —  not FIPS-validated  ·  pre-audit"


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


# The supplied mark is not cleanly cut out: no pixel in it is fully
# transparent, and a faint saturated-blue haze (alpha 1-31) covers the whole
# square. Composited onto a dark ground that haze reads as a visible navy
# rectangle around the atom. Knocking out everything below this threshold
# removes it while leaving the atom's own glow intact — measured by comparing
# thresholds 30/50/70, of which 50 and above start eating the outer glow.
HAZE_FLOOR = 30


def load_mark() -> Image.Image:
    im = Image.open(MARK_SRC).convert("RGBA")
    r, g, b, a = im.split()
    a = a.point(
        lambda v: 0 if v <= HAZE_FLOOR else min(255, int((v - HAZE_FLOOR) * 255 / (255 - HAZE_FLOOR)))
    )
    im = Image.merge("RGBA", (r, g, b, a))
    return im.crop(im.getbbox())  # trim the transparent margin


# ── Favicons ────────────────────────────────────────────────────────────────

def build_icon(size: int, mark: Image.Image) -> Image.Image:
    ss = 4  # supersample so the tile corners and the mark stay clean
    s = size * ss
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))

    # Dark rounded tile. This is the whole fix: the mark itself is unchanged,
    # but on transparency its pale blues vanished against a light tab strip.
    tile = Image.new("RGBA", (s, s), OMNI_BLACK + (255,))
    tile_mask = Image.new("L", (s, s), 0)
    ImageDraw.Draw(tile_mask).rounded_rectangle(
        [0, 0, s - 1, s - 1], radius=int(s * 0.22), fill=255
    )
    img.paste(tile, (0, 0), tile_mask)

    # The mark, filling more of the tile than it used to so it reads small.
    inset = int(s * 0.08)
    m = mark.resize((s - inset * 2, s - inset * 2), Image.LANCZOS)
    img.alpha_composite(m, (inset, inset))

    # Re-apply the tile mask so the mark's glow cannot bleed past the corners.
    out = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    out.paste(img, (0, 0), tile_mask)
    return out.resize((size, size), Image.LANCZOS)


# ── Share card ──────────────────────────────────────────────────────────────

def build_share_card(mark: Image.Image) -> Image.Image:
    W, H = 1200, 630
    img = Image.new("RGB", (W, H), OMNI_BLACK)

    # Vertical wash, omni-black into omni-dark, matching the page substrate.
    ramp = Image.new("RGB", (1, H))
    px = ramp.load()
    for y in range(H):
        t = y / (H - 1)
        px[0, y] = tuple(round(OMNI_BLACK[i] + (OMNI_DARK[i] - OMNI_BLACK[i]) * t) for i in range(3))
    img.paste(ramp.resize((W, H)), (0, 0))

    # Violet glow behind the mark, echoing the hero's radial wash.
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    for i in range(70, 0, -1):
        gd.ellipse([950 - i * 6, 300 - i * 6, 950 + i * 6, 300 + i * 6],
                   fill=OMNI_VIOLET + (3,))
    img = Image.alpha_composite(img.convert("RGBA"), glow).convert("RGB")
    draw = ImageDraw.Draw(img, "RGBA")

    # The mark.
    mh = 300
    mw = round(mark.width * mh / mark.height)
    img.paste(mark.resize((mw, mh), Image.LANCZOS), (950 - mw // 2, 300 - mh // 2),
              mark.resize((mw, mh), Image.LANCZOS))
    draw = ImageDraw.Draw(img, "RGBA")

    pad = 76

    # Wordmark.
    draw.text((pad, pad), "OMNITUUM", font=font(FONT_BOLD, 34), fill=WHITE)

    # Headline — the site's current H1, verbatim.
    h_font = font(FONT_BOLD, 60)
    draw.text((pad, pad + 96), "Add post-quantum", font=h_font, fill=WHITE)
    draw.text((pad, pad + 166), "protection without", font=h_font, fill=WHITE)
    draw.text((pad, pad + 236), "rebuilding your app.", font=h_font, fill=WHITE)

    # Supporting line.
    b_font = font(FONT_REG, 24)
    draw.text((pad, pad + 330), "Hybrid X25519 + ML-KEM-1024. Your keys stay in",
              font=b_font, fill=GRAY_300)
    draw.text((pad, pad + 364), "your infrastructure — Omnituum holds none of them.",
              font=b_font, fill=GRAY_300)

    # The disclaimer. Required on every customer-facing asset; never remove it.
    draw.line([pad, H - 108, W - pad, H - 108], fill=(255, 255, 255, 20), width=1)
    draw.text((pad, H - 84), DISCLAIMER, font=font(FONT_MONO, 18), fill=GRAY_400)

    return img


# ── Right-sized logo variants ───────────────────────────────────────────────
#
# The navbar renders its logo 20px tall and was being served 1121x107 at 186 KB.
# The footer renders 44px tall from 1121x238 at 296 KB. Both sources stay in
# brand/ as the originals; what ships is scaled for 3x retina and quantized.

def resize_logo(src: Path, target_h: int, colors: int = 64) -> Image.Image | None:
    if not src.exists():
        print(f"  (skipped {src.name} — not present)")
        return None
    im = Image.open(src).convert("RGBA")
    im = im.crop(im.getbbox())
    w = round(im.width * target_h / im.height)
    return im.resize((w, target_h), Image.LANCZOS).quantize(colors=colors, method=Image.FASTOCTREE)


def report(path: Path, label: str = "") -> None:
    im = Image.open(path)
    print(f"  {path.name:<34} {im.size[0]}x{im.size[1]:<6} {os.path.getsize(path)/1024:7.1f} KB {label}")


def main() -> None:
    PUBLIC.mkdir(parents=True, exist_ok=True)
    mark = load_mark()

    for size in (16, 32, 48, 180, 192, 512):
        name = {180: "apple-touch-icon.png",
                192: "android-chrome-192x192.png",
                512: "android-chrome-512x512.png"}.get(size, f"favicon-{size}x{size}.png")
        path = PUBLIC / name
        icon = build_icon(size, mark)
        if size >= 180:
            # 180px and up carry enough pixels that a 128-colour palette is
            # indistinguishable and roughly a fifth of the bytes.
            icon = icon.quantize(colors=128, method=Image.FASTOCTREE)
        icon.save(path, optimize=True)
        report(path)

    # .ico carrying the three small rasters, for legacy chrome.
    ico = PUBLIC / "favicon.ico"
    build_icon(48, mark).save(ico, sizes=[(16, 16), (32, 32), (48, 48)])
    report(ico)

    card = PUBLIC / "omnituum-share-card.png"
    build_share_card(mark).save(card, optimize=True)
    report(card)

    for src_name, out_name, h in (
        ("omnituum-text-only-source.png", "omnituum-wordmark.png", 60),
        ("omnituum-with-tag-line-source.png", "omnituum-footer-logo.png", 132),
    ):
        out = resize_logo(BRAND / src_name, h)
        if out is not None:
            path = PUBLIC / out_name
            out.save(path, optimize=True)
            report(path)


if __name__ == "__main__":
    main()
