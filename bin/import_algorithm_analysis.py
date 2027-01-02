"""Package a self-contained Algorithm Analysis page for the personal site.

Run site/build.py in vltanh/lean4-algorithm-analysis, then pass the resulting
.lake/site/index.html to this script. Jekyll embeds the topic data at build time.
Each JSON file holds one subject with a separate line for each procedure.
"""

import argparse
import json
import re
from itertools import groupby
from pathlib import Path

TARGET = Path(__file__).resolve().parents[1] / "standalone" / "algorithm-analysis"
RECORDS = '<script id="records" type="application/json">'
FRONT = """---
layout: null
permalink: /algorithm-analysis/
---
"""
JOIN = """[
{%- assign subjects = 'SUBJECTS' | split: ',' -%}
{%- for subject in subjects -%}
  {%- capture data -%}{% include_relative _entries/{{ subject }}.json %}{%- endcapture -%}
  {%- assign data = data | strip_newlines -%}
  {%- assign length = data | size | minus: 2 -%}
  {{- data | slice: 1, length -}}
  {%- unless forloop.last -%},{%- endunless -%}
{%- endfor -%}
]"""


def package(page):
    head, raw = page.split(RECORDS)
    raw, tail = raw.split("</script>", 1)
    if "{% endraw %}" in head + tail:
        raise ValueError("Unexpected Liquid delimiter in the template")
    parts = {}
    for area, rows in groupby(json.loads(raw), key=lambda row: row["area"]):
        key = re.sub("[^a-z0-9]+", "-", area.lower()).strip("-")
        if not key or key in parts:
            raise ValueError(f"Ambiguous subject name {area!r}")
        lines = (json.dumps(row, ensure_ascii=False, separators=(",", ":")) for row in rows)
        data = "[\n" + ",\n".join(lines) + "\n]\n"
        parts[key] = (data.replace("<", r"\u003c").replace("{{", r"\u007b{")
                          .replace("{%", r"\u007b%"))
    if not parts:
        raise ValueError("Empty catalogue")
    loop = JOIN.replace("SUBJECTS", ",".join(parts))
    template = (FRONT + "{% raw %}" + head + RECORDS + "{% endraw %}" + loop
                + "{% raw %}</script>" + tail.rstrip("\n") + "{% endraw %}\n")
    return template, parts


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("page", type=Path)
    args = parser.parse_args()
    template, parts = package(args.page.read_text(encoding="utf-8"))
    target = TARGET / "_entries"
    target.mkdir(parents=True, exist_ok=True)
    for name, data in parts.items():
        (target / f"{name}.json").write_text(data, encoding="utf-8")
    (TARGET / "index.html").write_text(template, encoding="utf-8")


if __name__ == "__main__":
    main()
