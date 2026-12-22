// Exploratory numerical diagrams. The formal statements live in the Lean library.
document.querySelectorAll(".lab").forEach((box) => {
  const $ = (q) => box.querySelector(q);
  const slider = $("input"),
    num = Number(box.dataset.number);
  const ink = "#194b46",
    rust = "#a64926",
    gold = "#ae7b36",
    faint = "#bcb39e",
    aqua = "#c5ddd2",
    peach = "#f5cfaa",
    paper = "#fffaf0";
  const { sin, cos, tan, PI, floor, ceil, abs } = Math;
  const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
  const fmt = (n, digits = 2) => n.toLocaleString("en-US", { maximumFractionDigits: digits });
  const txt = (x, y, t, col = ink, anchor = "middle") => `<text x="${x}" y="${y}" style="fill:${col}" text-anchor="${anchor}">${t}</text>`;
  const path = (d, stroke = ink, fill = "none", width = 2.5, dash = "") =>
    `<path d="${d}" stroke="${stroke}" fill="${fill}" stroke-width="${width}" stroke-linejoin="round" stroke-dasharray="${dash}"/>`;
  const ln = (a, b, c, d, col = ink, width = 2.5, dash = "") => path(`M${a} ${b}L${c} ${d}`, col, "none", width, dash);
  const dot = (x, y, r = 5, fill = ink, stroke = "none", w = 2) =>
    `<circle cx="${x}" cy="${y}" r="${r}" stroke="${stroke}" stroke-width="${w}" fill="${fill}"/>`;
  const rect = (x, y, w, h, stroke = ink, fill = aqua) => path(`M${x} ${y}h${w}v${h}h${-w}Z`, stroke, fill);
  const poly = (pts, s, f, w) => path("M" + pts.join("L") + "Z", s, f, w);
  const point = (x, y, r, t) => [x + r * cos(t), y - r * sin(t)];
  function view(d, description, answer, h = 265) {
    $(".drawing").innerHTML = `<svg viewBox="0 0 540 ${h}" role="img" aria-label="${description}">${d}</svg>`;
    $(".outcome").innerHTML = answer;
  }
  function controls(label, min, max, step, start, presets, run, format = fmt) {
    $(".controls label").textContent = label;
    Object.assign(slider, { min, max, step, value: start });
    function update() {
      const n = Number(slider.value);
      $("output").textContent = format(n);
      for (const btn of $(".presets").children) btn.setAttribute("aria-pressed", String(+btn.value === n));
      run(n);
    }
    for (const [name, value] of presets) {
      const btn = document.createElement("button");
      btn.textContent = name;
      btn.value = value;
      btn.onclick = () => {
        slider.value = value;
        update();
      };
      $(".presets").append(btn);
    }
    slider.oninput = update;
    update();
  }
  function tableRow(y, label, value, col = ink) {
    return txt(16, y, label, col, "start") + txt(524, y, value, col, "end") + ln(16, y + 11, 524, y + 11, faint, 1);
  }
  function regular(x, y, n, r, offset = 0) {
    return Array.from({ length: n }, (_, i) => point(x, y, r, offset + (2 * PI * i) / n));
  }
  const experiments = {
    13() {
      const ratio = 1 + 24 / 60 + 51 / 3600 + 10 / 216000;
      controls(
        "Length of one side in steps",
        1,
        60,
        1,
        30,
        [
          ["15 steps", 15],
          ["30 steps", 30],
          ["60 steps", 60],
        ],
        (n) => {
          const side = n * 3.3,
            x = 141 - side / 2,
            y = 121 - side / 2;
          view(
            rect(x, y, side, side, ink, aqua) +
              ln(x, y + side, x + side, y, rust, 4) +
              dot(x, y + side, 4, rust) +
              dot(x + side, y, 4, rust) +
              txt(141, 249, n + " steps") +
              txt(399, 63, "Two sides") +
              txt(399, 93, 2 * n + " steps") +
              txt(399, 155, "Shortcut", rust) +
              txt(399, 185, fmt(n * ratio) + " steps", rust),
            "A straight path runs from the lower left to the upper right of a square.",
            `The shortcut takes about <b>${fmt(n * ratio)} steps</b>. You save about ${fmt(n * (2 - ratio))} steps. The multiplier stays the same, about 1.4142.`
          );
        }
      );
    },
    14() {
      controls(
        "Cargo in grams",
        0,
        300,
        10,
        0,
        [
          ["Empty", 0],
          ["One coin", 50],
          ["Full load", 300],
        ],
        (n) => {
          const total = n + 200,
            depth = total * 0.16,
            base = 134 + depth,
            top = base - 105;
          view(
            rect(30, 134, 245, 93, "none", "#a6d1d5") +
              path("M30 97V227H275V134M352 115V227H492V115") +
              rect(353, 226 - depth, 138, depth, "none", "#a6d1d5") +
              rect(84, top, 138, 105, "none", paper) +
              rect(84, 134, 138, depth, "none", peach) +
              path(`M84 ${top}v105h138v-105`, rust, "none", 4) +
              seq(Math.ceil(n / 50), (i) => rect(107, base - 14 - 14 * i, 92 * Math.min(1, (n - i * 50) / 50), 12, rust, "#e7b967")) +
              ln(30, 134, 275, 134, ink, 1.6, "6 5") +
              txt(153, 30, "Boat + cargo") +
              txt(153, 251, total + " g", rust) +
              txt(422, 85, "Spilled water") +
              txt(422, 251, total + " g"),
            "A floating boat settles lower as cargo is added. The level of the water caught in a cup rises equally.",
            `The boat weighs <b>${total} grams</b> including cargo. ${n ? "Adding " + n + " grams sends another " + n + " grams of water into the cup." : "Even empty it pushes 200 grams of water into the cup."}`
          );
        }
      );
    },
    1() {
      controls(
        "Jars in the store",
        1,
        2800,
        1,
        2400,
        [
          ["One fewer", 2399],
          ["Proposed stock", 2400],
          ["Another match", 400],
        ],
        (n) => {
          const stage = floor(n / 7) * 480,
            powell = (n * 342) / 5,
            block = floor(n / 10) * 684 + floor(((n % 10) * 480) / 7),
            left = n % 7;
          const answer = floor((n * 480) / 7),
            extra = answer - stage,
            rem = (n * 480) % 7;
          const d =
            seq(7, (i) => rect(39 + 68 * i, 10, 54, 49, i < left ? rust : faint, i < left ? peach : paper)) +
            txt(270, 91, `${floor(n / 7)} groups of seven · ${left} left over`) +
            tableRow(135, "Groups of seven", fmt(stage)) +
            tableRow(179, "57 per 400 scoops", fmt(powell)) +
            tableRow(223, "684 per ten jars", fmt(block));
          view(
            d,
            "Seven slots show how many containers remain. Three proposed rules give counts below.",
            `<b>${stage === powell && stage === block ? "All three rules agree." : "The rules give different results."}</b> Go back to the groups of seven and pool the loose jars. There are ${fmt(extra)} more full shares of seven, for ${fmt(answer)} in all, with ${rem} measure${rem === 1 ? "" : "s"} left.`,
            242
          );
        }
      );
    },
    2() {
      controls(
        "Larger number",
        14,
        26,
        1,
        15,
        [
          ["Try 14", 14],
          ["Try 15", 15],
          ["Try 16", 16],
        ],
        (a) => {
          const b = 27 - a,
            product = a * b,
            gap = a - b;
          let d =
            rect(24, 19, 18 * a, 6, ink, ink) +
            rect(24, 46, 18 * b, 6, rust, rust) +
            txt(24, 88, `${a} + ${b} = 27`, ink, "start") +
            txt(516, 88, `Gap of ${gap}`, rust, "end");
          d +=
            tableRow(132, "Product", `${a} × ${b} = ${product}`) +
            tableRow(175, "Add the gap", `${product} + ${gap} = ${product + gap}`) +
            tableRow(218, "Target", 183, rust);
          view(
            d,
            "Two bars show the two numbers, which always add to 27.",
            product + gap === 183
              ? `<b>${a} and ${b} work.</b> Now try ${a === 15 ? 14 : 15} as the larger number. Watch how the product and gap compensate for one another.`
              : `The sum still works. The second calculation is <b>${183 - product - gap} short</b>. Bring the numbers closer together.`,
            242
          );
        }
      );
    },
    3() {
      controls(
        "Diameter",
        3,
        18,
        1,
        9,
        [
          ["6 units", 6],
          ["Rhind field", 9],
          ["Twice as wide", 18],
        ],
        (d) => {
          const r = 5.5 * d,
            side = (d * 8) / 9,
            circle = (PI * d * d) / 4,
            square = side * side,
            s = 11 * side;
          view(
            dot(136, 111, r, aqua, ink) +
              ln(136 - r, 111, 136 + r, 111) +
              txt(136, 102, d) +
              rect(402 - s / 2, 111 - s / 2, s, s, rust, peach) +
              txt(402, 116, fmt(side), rust) +
              txt(136, 242, `Circle ≈ ${fmt(circle)}`) +
              txt(402, 242, `Square ≈ ${fmt(square)}`, rust),
            "A circle beside the square obtained by removing a ninth of its diameter.",
            `Remove a ninth of ${d} and square what remains. The estimate is about <b>${fmt(square - circle, 3)} square units too large</b>. Try another diameter. The excess stays near ${fmt((square / circle - 1) * 100)}% of the circle’s area.`
          );
        }
      );
    },
    4() {
      controls(
        "Position along each side",
        0,
        100,
        1,
        50,
        [
          ["Corners", 0],
          ["Quarter", 25],
          ["Midpoints", 50],
        ],
        (n) => {
          const q = n / 100,
            t = q * 216,
            area = 4 * (q * q + (1 - q) * (1 - q));
          view(
            rect(162, 18, 216, 216, faint, paper) +
              poly(
                [
                  [162 + t, 18],
                  [378, 18 + t],
                  [378 - t, 234],
                  [162, 234 - t],
                ],
                ink,
                aqua
              ) +
              ln(270, 18, 270, 234, ink, 1.4, "5 5") +
              ln(162, 126, 378, 126, ink, 1.4, "5 5") +
              txt(270, 260, `Inner area = ${fmt(area, 4)}`) +
              rect(16, 72, 108, 108, rust, peach) +
              txt(70, 132, "1 unit²", rust),
            "A reference square and a four-tile grid with an inscribed square whose corners move together.",
            n === 50
              ? "<b>Exactly twice the area.</b> Each of the four small squares contributes half. Slide the corners off the midpoints and the inner square grows."
              : `The large frame covers four tiles. The four corner triangles take away <b>${fmt(4 - area, 4)} tiles</b>. Can you leave exactly two?`,
            280
          );
        },
        (n) => n + "%"
      );
    },
    5() {
      controls(
        "Observer’s position",
        0,
        360,
        1,
        250,
        [
          ["One view", 230],
          ["Another view", 305],
          ["Other side", 90],
        ],
        (n) => {
          const at = (v) => point(263, 133, 108, (v * PI) / 180),
            a = at(30),
            b = at(150),
            c = at(n),
            same = n === 30 || n === 150,
            minor = n > 30 && n < 150;
          const angle = minor ? 120 : 60;
          view(
            dot(263, 133, 108, paper, faint) +
              (!same ? poly([a, c, b], ink, aqua) : "") +
              ln(...a, ...b, rust, 4) +
              dot(...a, 6, rust) +
              dot(...b, 6, rust) +
              dot(...c, 8, ink) +
              txt(456, 120, "Angle") +
              txt(456, 150, same ? "—" : angle + "°", rust) +
              txt(76, 120, "Fixed", rust) +
              txt(76, 143, "opening", rust),
            "Two rust posts stay fixed on a circle. The green observer moves along its rim.",
            same
              ? "<b>At a post.</b> One sight line now has zero length, so there is no viewing angle. Move one degree farther."
              : `From here the posts appear <b>${angle}° apart</b>. Travel along the same arc and that angle stays fixed. Pass either post and it becomes ${180 - angle}° instead.`
          );
        },
        (n) => n + "°"
      );
    },
    6() {
      controls(
        "Sides of each fence",
        0,
        7,
        1,
        0,
        [
          ["6 sides", 0],
          ["24 sides", 2],
          ["Archimedes · 96", 4],
        ],
        (k) => {
          const n = 6 * 2 ** k,
            a = PI / n,
            // A hexagon inscribed in the unit circle has side one. Drop the rounding error of sin(π/6).
            lo = n === 6 ? 3 : n * sin(a),
            hi = n * tan(a);
          view(
            poly(regular(136, 127, n, 96 / cos(a), a), rust, peach, 2) +
              dot(136, 127, 96, paper, "#292d28", 1.7) +
              poly(regular(136, 127, n, 96), ink, aqua, 1.6) +
              txt(391, 63, "Outer bound", rust) +
              txt(391, 91, (ceil(hi * 1e6) / 1e6).toFixed(6), rust) +
              txt(391, 138, "π ≈ 3.141593") +
              txt(391, 188, "Inner bound") +
              txt(391, 216, (floor(lo * 1e6) / 1e6).toFixed(6)),
            "A circle between an inner teal polygon and an outer orange polygon. Numerical bounds are rounded outward.",
            `Divide each perimeter by the circle’s diameter. The gap between the two ratios is about <b>${fmt(hi - lo, 7)}</b>. The display rounds the bounds outward. Archimedes expressed his results as fractions.`
          );
        },
        (k) => fmt(6 * 2 ** k)
      );
    },

    7() {
      controls(
        "Distance behind the rear pole (bu)",
        121,
        143,
        1,
        127,
        [
          ["Same distance", 123],
          ["Historical", 127],
          ["Double the gap", 131],
        ],
        (b) => {
          const gap = b - 123,
            excess = 5000 / gap,
            dist = 123000 / gap;
          const diagram =
            ln(34, 185, 506, 185, faint, 2) +
            ln(95, 100, 95, 185, ink, 5) +
            ln(338, 100, 338, 185, ink, 5) +
            ln(95 + 123 * 0.61, 185, 40, 185 - 85 * (1 + 55 / (123 * 0.61)), rust, 2) +
            ln(338 + b * 0.61, 185, 283, 185 - 85 * (1 + 55 / (b * 0.61)), rust, 2) +
            dot(95 + 123 * 0.61, 185, 6, rust) +
            dot(338 + b * 0.61, 185, 6, rust) +
            txt(133, 216, "123 bu", rust) +
            txt(338 + 0.305 * b, 216, b + " bu", rust) +
            txt(95, 29, "Front pole") +
            txt(338, 29, "Rear pole") +
            txt(57, 143, "5 bu") +
            txt(301, 143, "5 bu") +
            ln(95, 70, 338, 70, faint, 1.5, "4 4") +
            txt(217, 60, "1,000 bu apart");
          view(
            diagram,
            "Schematic of two equal poles. Each sight line extends to the left toward the same peak. Distances are compressed.",
            gap <= 0
              ? "<b>There’s no peak that fits.</b> You must step back farther at the rear pole. Equal distances give parallel lines that never meet."
              : `The gap grows by ${gap} bu with each drop of 5 bu. The peak stands <b>${fmt(excess + 5)} bu high</b> and lies about ${fmt(dist)} bu from the first pole. Multiply the pole height by 1,000 ÷ ${gap}, then add 5. Distances are compressed in the picture.`,
            239
          );
        }
      );
    },
    8() {
      controls(
        "Days after 7 Deer",
        0,
        260,
        1,
        20,
        [
          ["Start", 0],
          ["13 days", 13],
          ["20 days", 20],
          ["260 days", 260],
        ],
        (n) => {
          const number = ((n + 6) % 13) + 1,
            offset = n % 20;
          function wheel(cx, steps, title, value) {
            const i = n % steps,
              angle = (j) => PI / 2 - (2 * PI * j) / steps;
            return (
              dot(cx, 119, 94, paper, faint) +
              seq(steps, (j) => dot(...point(cx, 119, 94, angle(j)), j === i ? 9 : 5, j === i ? rust : ink)) +
              ln(cx, 52, cx, 20, rust, 2) +
              txt(cx, 122, value, (offset === 0 && steps === 20) || (number === 7 && steps === 13) ? rust : ink) +
              txt(cx, 248, title)
            );
          }
          view(
            wheel(138, 13, "13 numbers", number) + wheel(402, 20, "20 names", offset === 0 ? "Deer" : "Deer + " + offset),
            "Two wheels show the number and day-name positions relative to 7 Deer. The upper dot is each starting position.",
            n === 260
              ? "<b>7 Deer returns.</b> Twenty turns of the number wheel and thirteen turns of the name wheel take the same 260 days."
              : n === 0
                ? "Both counters start at <b>7 Deer</b>. Try advancing 13 days or 20 days. Does either bring both marks back to the top?"
                : `The number is <b>${number}</b>. ${offset === 0 ? "The deer is back." : `The name is ${offset} place${offset === 1 ? "" : "s"} past Deer.`} The pair has yet to repeat. This counts positions in a cycle, without assigning an absolute date.`
          );
        }
      );
    },
    9() {
      controls(
        "Angle from vertical",
        1,
        45,
        0.1,
        7.2,
        [
          ["Half the angle", 3.6],
          ["Historical", 7.2],
          ["30 degrees", 30],
        ],
        (n) => {
          const a = (n * PI) / 180,
            center = [208, 224],
            p = (r) => point(...center, r, PI / 2 - a);
          const outer = p(168);
          view(
            path("M40 224A168 168 0 0 1 376 224Z", faint, aqua) +
              ln(208, 224, 208, 22) +
              ln(208, 224, ...p(208)) +
              ln(208, 5, 208, 56, gold, 4) +
              ln(outer[0], 5, outer[0], outer[1], gold, 4) +
              path(`M208 56A168 168 0 0 1 ${p(168).join(" ")}`, rust, "none", 5) +
              dot(208, 56, 4, rust) +
              dot(...p(168), 4, rust) +
              dot(208, 224, 5) +
              txt(442, 65, "Arc length", rust) +
              txt(442, 94, "5,000 stades", rust) +
              txt(440, 155, "Central angle") +
              txt(440, 186, fmt(n, 1) + "°") +
              txt(98, 35, "Sunlight", rust),
            "Parallel golden rays above a spherical Earth. The angle between the local verticals equals the angle from vertical at the second city.",
            `If ${fmt(n, 1)}° of the meridian is 5,000 stades, the full 360° is about <b>${fmt(Math.round((5000 * 360) / n))} stades</b>. This assumes parallel sunlight, a spherical Earth and two places on the same meridian. The drawing shows angles, with Earth resized to fit.`,
            253
          );
        },
        (n) => fmt(n, 1) + "°"
      );
    },
    10() {
      controls(
        "Choose a setting",
        11,
        60,
        1,
        20,
        [
          ["1.5", 15],
          ["Diophantus · 2", 20],
          ["3", 30],
        ],
        (k) => {
          const x = (80 * k) / (k * k + 100),
            y = (4 * (k * k - 100)) / (k * k + 100);
          const sq = (cx, a, fill, stroke) => rect(cx - 19 * a, 181 - 38 * a, 38 * a, 38 * a, stroke, fill) + txt(cx, 214, fmt(a, 3) + "²", stroke);
          view(
            sq(82, x, aqua, ink) + txt(173, 132, "+") + sq(263, y, peach, rust) + txt(357, 132, "=") + sq(454, 4, paper, ink),
            "Two square areas on the left always sum to the square on the right, which has side four.",
            `<b>${fmt(x * x, 3)} + ${fmt(y * y, 3)} = 16.</b> ${k === 20 ? "The two exact sides are 16/5 and 12/5." : "Displayed values are rounded."} The numbers inside the sum are areas. Each label under a square tells you how to get its area from its side.`,
            240
          );
        },
        (k) => fmt(k / 10, 1)
      );
    },
    11() {
      controls(
        "Where the ray lands",
        -20,
        20,
        1,
        13,
        [
          ["Above", 13],
          ["At the tip", 0],
          ["Below", -15],
        ],
        (k) => {
          const t = k / 10,
            x = 128 + 32 * t * t,
            y = 155 - 64 * t,
            f = [160, 155];
          const direction = Math.atan2(f[1] - y, f[0] - x);
          const arrow = (a, b, angle, color) => poly([[a, b], point(a, b, 11, -angle + 2.65), point(a, b, 11, -angle - 2.65)], color, color, 1);
          const end = point(...f, 48, -direction);
          view(
            ln(45, 155, 513, 155, faint, 1.5, "5 5") +
              path("M256 27Q0 155 256 283", ink, "none", 4) +
              ln(506, y, x, y, gold, 3) +
              arrow(380, y, PI, gold) +
              ln(x, y, ...end, rust, 3) +
              arrow(...point(...f, 35, -direction), direction, rust) +
              dot(x, y, 6, ink) +
              dot(...f, 6, rust) +
              txt(414, y < 148 ? 257 : 52, "Focus", rust) +
              ln(370, y < 148 ? 251 : 46, 170, 155, rust, 1, "4 5"),
            "A horizontal light ray arriving from the right is reflected off a parabolic cross section through its fixed focus.",
            "The incoming ray is gold. The reflected ray is rust. Change the landing point. <b>The reflected ray always crosses the same focus.</b> The mirror’s slope changes at just the rate needed to steer the light there.",
            309
          );
        },
        (k) => (k === 0 ? "Center" : fmt(abs(k / 5)) + (k > 0 ? " above" : " below"))
      );
    },
    12() {
      controls(
        "Circle diameter in meters",
        1,
        500,
        1,
        113,
        [
          ["1 meter", 1],
          ["113 meters", 113],
          ["500 meters", 500],
        ],
        (d) => {
          const mm = (a) => (a - PI) * d * 1000;
          const data = [
            ["223 / 71", 223 / 71],
            ["22 / 7", 22 / 7],
            ["3.1416", 3.1416],
            ["355 / 113", 355 / 113],
          ];
          const rows = data
            .map(([label, a], i) => {
              const diff = mm(a),
                y = 62 + 48 * i,
                col = diff > 0 ? rust : ink;
              return (
                txt(3, y + 6, label, col, "start") +
                ln(113, y, 390, y, faint, 1) +
                ln(246, y, 246 + diff * 0.219, y, col, 7) +
                dot(246 + diff * 0.219, y, 4, col) +
                txt(535, y + 6, (diff > 0 ? "+" : "−") + fmt(abs(diff), 5), col, "end")
              );
            })
            .join("");
          view(
            rows + ln(246, 32, 246, 228, ink, 1.3) + txt(167, 20, "Short") + txt(322, 20, "Long", rust) + txt(535, 20, "Error (mm)", ink, "end"),
            "Signed length errors of four cords on the same millimeter scale. Negative is too short and positive means overlap.",
            `On a circle ${d} meters across, 355/113 leaves an overlap of just <b>${fmt(mm(355 / 113), 6)} millimeters</b>. The two smallest errors are too close to zero to separate by eye. Compare their numbers.`,
            240
          );
        }
      );
    },
  };
  experiments[num]();
});
