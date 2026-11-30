#!/usr/bin/env python3
"""Cut the icon fonts down to the icons the site shows.

The full Font Awesome and Academicons fonts hold thousands of icons, and a page
uses a handful. This script writes a small copy of each font with only the icons
in use, and a Sass partial that tells the browser which characters each small
font holds (`unicode-range`). A page then downloads the small font; an icon that
is not in it still shows, because the browser falls back to the full font for
that character.

Run it after adding or removing icons, on a production build whose CSS has been
purged, so that the stylesheets list exactly the icons in use:

    JEKYLL_ENV=production bundle exec jekyll build
    purgecss -c purgecss.config.js
    python3 bin/subset_icon_fonts.py _site

It needs `fonttools` with WOFF2 support (`pip install "fonttools[woff]"`).

It writes:
    assets/webfonts/fa-solid-900.subset.woff2
    assets/webfonts/fa-brands-400.subset.woff2
    assets/fonts/academicons.subset.woff2
    _sass/_icon-subsets.scss
"""

import re
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

REPO = Path(__file__).resolve().parent.parent

# Each font: the family and weight it is declared with, the full font to cut
# from, the small font to write, its address as seen from assets/css/main.css,
# and the purged stylesheet that names the icons in use.
FONTS = [
    {
        "family": "Font Awesome 7 Free",
        "weight": 900,
        "source": "assets/webfonts/fa-solid-900.woff2",
        "output": "assets/webfonts/fa-solid-900.subset.woff2",
        "url": "../webfonts/fa-solid-900.subset.woff2",
        "stylesheet": "assets/css/main.css",
    },
    {
        "family": "Font Awesome 7 Brands",
        "weight": 400,
        "source": "assets/webfonts/fa-brands-400.woff2",
        "output": "assets/webfonts/fa-brands-400.subset.woff2",
        "url": "../webfonts/fa-brands-400.subset.woff2",
        "stylesheet": "assets/css/main.css",
    },
    {
        "family": "Academicons",
        "weight": 400,
        "source": "assets/fonts/academicons.ttf",
        "output": "assets/fonts/academicons.subset.woff2",
        "url": "../fonts/academicons.subset.woff2",
        "stylesheet": "assets/css/academicons.min.css",
    },
]

# The characters an icon rule draws: the value of `--fa` or of `content`.
ICON_VALUE = re.compile(r'(?:--fa|content)\s*:\s*"((?:[^"\\]|\\.)*)"')
ESCAPE = re.compile(r"\\([0-9a-fA-F]{1,6})\s?|\\(.)")


def characters_in(stylesheet: str) -> set[int]:
    """Every character that an icon rule of the stylesheet can draw."""
    found = set()
    for value in ICON_VALUE.findall(stylesheet):
        text = ESCAPE.sub(lambda m: chr(int(m.group(1), 16)) if m.group(1) else m.group(2), value)
        found.update(ord(ch) for ch in text if not ch.isspace())
    return found


def unicode_range(codepoints: list[int]) -> str:
    """The code points as a CSS `unicode-range`, with runs joined."""
    parts = []
    start = previous = codepoints[0]
    for cp in codepoints[1:] + [None]:
        if cp is not None and cp == previous + 1:
            previous = cp
            continue
        parts.append(f"U+{start:X}" if start == previous else f"U+{start:X}-{previous:X}")
        start = previous = cp
    return ", ".join(parts)


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    site = Path(sys.argv[1])

    rules = []
    for font in FONTS:
        wanted = characters_in((site / font["stylesheet"]).read_text(encoding="utf-8"))
        source = REPO / font["source"]
        in_font = set(TTFont(source).getBestCmap())
        codepoints = sorted(wanted & in_font)
        if not codepoints:
            print(f"{font['family']} {font['weight']}: no icon in use, nothing written")
            continue

        options = subset.Options()
        options.flavor = "woff2"
        options.layout_features = []
        options.name_IDs = [1, 2, 4, 6]
        options.notdef_outline = True
        options.drop_tables += ["FFTM"]
        subsetter = subset.Subsetter(options)
        subsetter.populate(unicodes=codepoints)
        full = subset.load_font(str(source), options)
        subsetter.subset(full)
        output = REPO / font["output"]
        subset.save_font(full, str(output), options)

        # The range lists what the small font really holds.
        held = sorted(set(TTFont(output).getBestCmap()) & set(codepoints))
        assert held == codepoints, f"{output} lacks some of the icons asked for"
        rules.append(
            "@font-face {\n"
            f'  font-family: "{font["family"]}";\n'
            "  font-style: normal;\n"
            f"  font-weight: {font['weight']};\n"
            "  font-display: block;\n"
            f'  src: url("{font["url"]}") format("woff2");\n'
            f"  unicode-range: {unicode_range(held)};\n"
            "}\n"
        )
        print(f"{font['output']}: {len(held)} icons, {output.stat().st_size} bytes")

    header = (
        "// Written by bin/subset_icon_fonts.py. Do not edit by hand.\n"
        "//\n"
        "// Small copies of the icon fonts that hold only the icons in use. Each rule\n"
        "// comes after the rule for the full font of the same family, so the browser\n"
        "// takes the characters listed here from the small font and any other icon\n"
        "// from the full one.\n\n"
    )
    (REPO / "_sass" / "_icon-subsets.scss").write_text(header + "\n".join(rules), encoding="utf-8")


if __name__ == "__main__":
    main()
