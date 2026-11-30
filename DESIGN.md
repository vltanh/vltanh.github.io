---
name: vltanh.me
description: The personal site of The-Anh Vu-Le, set under a flat sky that is day in the light theme and night in the dark one.
colors:
  afternoon-blue: "#3f6f9f"
  afternoon-blue-deep: "#315c87"
  afternoon-blue-wash: "rgba(63, 111, 159, 0.16)"
  sun-peach: "#f9c79c"
  moon-cream: "#f3e4c1"
  dusk-indigo: "#2d3a5c"
  dusk-indigo-soft: "#44557a"
  slate-haze: "#5d6d8c"
  pale-sky-wash: "#eaf1f8"
  cloud-paper: "#f7fafd"
  daytime-sky: "#c3dbf3"
  cloud-white: "#ffffff"
  far-cloud: "#dceaf8"
  row-tint: "rgba(63, 111, 159, 0.06)"
  code-tint: "rgba(45, 58, 92, 0.06)"
  hairline: "rgba(45, 58, 92, 0.12)"
  footer-text: "#c4d0e4"
  moonlit-blue: "#a7c7e7"
  moonlit-blue-pale: "#c4dbef"
  moonlit-blue-wash: "rgba(167, 199, 231, 0.18)"
  starlight: "#e0e6f4"
  moonlit-haze: "#b8c2dc"
  twilight-blue: "#15203a"
  night-panel: "#1f2a48"
  night-sky: "#0e1730"
  night-cloud: "#27375f"
  far-night-cloud: "#1a2748"
  night-row-tint: "rgba(167, 199, 231, 0.05)"
  night-code: "#1a2540"
  night-hairline: "rgba(167, 199, 231, 0.22)"
  deep-night: "#0c1428"
  night-footer-text: "#9ba5c4"
typography:
  display:
    fontFamily: "Lora, Be Vietnam Pro, Georgia, serif"
    fontSize: "clamp(2.5rem, 6vw, 4.6rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Lora, Be Vietnam Pro, Georgia, serif"
    fontSize: "clamp(1.75rem, 3vw, 2.1rem)"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Lora, Be Vietnam Pro, Georgia, serif"
    fontSize: "clamp(1.35rem, 2.4vw, 1.6rem)"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.005em"
  title-sans:
    fontFamily: "Be Vietnam Pro, Inter, -apple-system, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.005em"
  body:
    fontFamily: "Be Vietnam Pro, Inter, -apple-system, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    letterSpacing: "0.003em"
  body-post:
    fontFamily: "Be Vietnam Pro, Inter, -apple-system, system-ui, sans-serif"
    fontSize: "1.06rem"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "0.003em"
  nav:
    fontFamily: "Be Vietnam Pro, Inter, -apple-system, system-ui, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "0.04em"
  label:
    fontFamily: "Be Vietnam Pro, Inter, -apple-system, system-ui, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 600
    letterSpacing: "0.06em"
  label-sm:
    fontFamily: "Be Vietnam Pro, Inter, -apple-system, system-ui, sans-serif"
    fontSize: "0.7rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0.06em"
  hand:
    fontFamily: "Caveat, Segoe Script, cursive"
    fontSize: "1.6rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.01em"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.86rem"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  code: "6px"
  inner: "8px"
  row: "10px"
  panel: "14px"
  capsule: "999px"
  round: "50%"
spacing:
  list-inset-phone: "0.5rem"
  marker-gap: "0.7rem"
  list-inset: "0.9rem"
  section-below: "1.2rem"
  header-top: "2.4rem"
  header-bottom: "2.75rem"
  section-above: "3rem"
components:
  nav-tab:
    backgroundColor: "transparent"
    textColor: "{colors.dusk-indigo}"
    typography: "{typography.nav}"
    rounded: "{rounded.capsule}"
    padding: "0.5rem 0.95rem"
  nav-tab-hover:
    backgroundColor: "color-mix(in srgb, #ffffff 55%, transparent)"
    textColor: "{colors.dusk-indigo}"
  nav-tab-active:
    backgroundColor: "{colors.cloud-white}"
    textColor: "{colors.dusk-indigo}"
  button-capsule:
    backgroundColor: "transparent"
    textColor: "{colors.dusk-indigo}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.capsule}"
    padding: "0.2rem 0.8rem"
  button-capsule-hover:
    backgroundColor: "{colors.afternoon-blue}"
    textColor: "{colors.cloud-paper}"
  button-solid:
    backgroundColor: "{colors.afternoon-blue-deep}"
    textColor: "{colors.cloud-paper}"
    rounded: "{rounded.capsule}"
    padding: "0.65rem 1.1rem"
  button-solid-hover:
    backgroundColor: "{colors.afternoon-blue}"
    textColor: "{colors.pale-sky-wash}"
  button-round:
    backgroundColor: "{colors.cloud-paper}"
    textColor: "{colors.dusk-indigo}"
    rounded: "{rounded.round}"
    size: "3rem"
  button-round-hover:
    backgroundColor: "{colors.afternoon-blue}"
    textColor: "{colors.cloud-paper}"
  tag-chip:
    backgroundColor: "transparent"
    textColor: "{colors.dusk-indigo}"
    typography: "{typography.label}"
    rounded: "{rounded.capsule}"
    padding: "0.3rem 0.9rem"
  tag-chip-hover:
    backgroundColor: "{colors.afternoon-blue}"
    textColor: "{colors.cloud-paper}"
  input-search:
    backgroundColor: "{colors.cloud-paper}"
    textColor: "{colors.dusk-indigo}"
    rounded: "{rounded.capsule}"
    padding: "0.55rem 1.1rem"
  list-row:
    backgroundColor: "transparent"
    textColor: "{colors.dusk-indigo}"
    rounded: "{rounded.row}"
    padding: "0.8rem 0.9rem"
  list-row-hover:
    backgroundColor: "{colors.row-tint}"
  card:
    backgroundColor: "{colors.cloud-paper}"
    textColor: "{colors.dusk-indigo}"
    rounded: "{rounded.panel}"
  panel-tinted:
    backgroundColor: "{colors.row-tint}"
    textColor: "{colors.dusk-indigo}"
    rounded: "{rounded.panel}"
    padding: "1.1rem 1.4rem 1.2rem 2rem"
  section-marker:
    backgroundColor: "{colors.sun-peach}"
    rounded: "{rounded.round}"
    size: "12px"
  code-inline:
    backgroundColor: "{colors.code-tint}"
    textColor: "{colors.afternoon-blue-deep}"
    rounded: "{rounded.code}"
    padding: "0.1em 0.45em"
---

# Design System: vltanh.me

## Overview

**Creative North Star: "The Flat Sky"**

Every page opens under a band of sky drawn in solid colour. Clouds made of capsules drift across it, and on the home page a sun sits low behind them. The dark theme is the same sky at night: the sun sinks below the clouds, a crescent moon rises, and stars come out. The page is the pale ground under that sky. Rounded mounds, tall and low in turn, carry the header into the content, and the footer is night at the foot of the page, with the same mounds rising from it.

Under the sky the site is quiet. Content sits directly on the page colour, the rows of a list are set apart by space, and the pointer is answered by a change of tone: a tint under a row, a capsule that fills, an underline that grows. Personality comes from a few small marks: the pig that walks along the brush stroke under each page title, the nickname written by hand beside the name, the small sun before each section heading.

The look is minimal and flat. Gradients, glows, drop shadows and painterly or textured effects are outside it. So are rules between the rows of a list, a straight edge that cuts the header off from the content, and a list entry styled apart from its neighbours.

**Key Characteristics:**

- A band of sky behind every page header: day in the light theme, night in the dark one.
- Solid colours, and shapes built from capsules, discs and rounded rectangles.
- Depth by tone. Nothing casts a shadow.
- Lists without rules. The row under the pointer is tinted.
- One accent blue, and one warm colour kept for the sun, the section markers and the pig.
- Italic serif titles, sans-serif reading text, handwriting for asides.
- Slow ambient motion in the sky, and short, plain transitions everywhere else.

## Colors

The palette is the blues of a clear sky with a single warm colour for the sun. Each colour is a CSS custom property in `_sass/_themes.scss` with a daytime value and a night value.

### Primary

- **Afternoon Blue** (#3f6f9f) by day, **Moonlit Blue** (#a7c7e7) at night: the accent. Links, dates and other labels, the brush stroke under page titles, the fill of a capsule under the pointer, the border of a hovered card, the focus ring.
- **Deep Afternoon Blue** (#315c87) by day, **Pale Moonlit Blue** (#c4dbef) at night: the accent under the pointer, as on a hovered link. By day Deep Afternoon Blue is also the fill of the solid button and the accent for text on the sky and in inline code, where it holds more contrast; at night Moonlit Blue does both.
- **Afternoon Blue Wash** (rgba(63, 111, 159, 0.16)) by day, **Moonlit Blue Wash** (rgba(167, 199, 231, 0.18)) at night: the soft underline under a link in running text, which grows to fill the link on hover, the highlighter stroke under bold text, and the text selection.

### Secondary

- **Sun Peach** (#f9c79c): the sun. By day it is also the dot before each section heading, the dot beside the section being read in a post's contents, and the pig.
- **Moon Cream** (#f3e4c1): the crescent moon. At night it takes over the dots and the pig.

### Neutral

- **Dusk Indigo** (#2d3a5c) by day, **Starlight** (#e0e6f4) at night: text and headings. Starlight is also the colour of the stars.
- **Slate Haze** (#5d6d8c) by day, **Moonlit Haze** (#b8c2dc) at night: secondary text, placeholders, and the 1px outline of capsules.
- **Soft Dusk Indigo** (#44557a) by day, Moonlit Haze at night: secondary text that sits on the sky, such as a page description or a tagline.
- **Pale Sky Wash** (#eaf1f8) by day, **Twilight Blue** (#15203a) at night: the page, and the mounds that rise into the sky.
- **Cloud Paper** (#f7fafd) by day, **Night Panel** (#1f2a48) at night: cards, the search field and the round buttons. Text on a filled accent capsule is Cloud Paper by day and Twilight Blue at night.
- **Daytime Sky** (#c3dbf3) by day, **Night Sky** (#0e1730) at night: the band behind the page header.
- **Cloud White** (#ffffff) by day, **Night Cloud** (#27375f) at night: the near clouds, and the capsule of the current tab.
- **Far Cloud** (#dceaf8) by day, **Far Night Cloud** (#1a2748) at night: the clouds further off.
- **Row Tint** (rgba(63, 111, 159, 0.06)) by day, **Night Row Tint** (rgba(167, 199, 231, 0.05)) at night: the row under the pointer, and the tinted panels (a post's contents, quotations, folded parts, an open abstract).
- **Code Tint** (rgba(45, 58, 92, 0.06)) by day, **Night Code** (#1a2540) at night: the ground of code.
- **Hairline** (rgba(45, 58, 92, 0.12)) by day, **Night Hairline** (rgba(167, 199, 231, 0.22)) at night: 1px borders of cards and round buttons, the line under the navigation bar once the page is scrolled, the frame of the portrait.
- **Footer.** Its ground is Dusk Indigo by day and **Deep Night** (#0c1428) at night, its text **Footer Text** (#c4d0e4) by day and **Night Footer Text** (#9ba5c4) at night, and its links Moonlit Blue in both themes.

### Named Rules

**The Day and Night Rule.** A style takes its colours from the custom properties, never from a literal value, so that it has a day and a night. Check every new element in both themes.

**The Solid Colour Rule.** Every fill is one solid colour. `linear-gradient` appears in the stylesheets only to draw a solid strip, such as the underline under a link. The one fade on the site is the foot of a collapsed code block.

**The One Warm Colour Rule.** Sun Peach, and Moon Cream at night, belong to the sun, the moon, the pig and the dots that mark sections. They never colour text and never fill a button. The hearts that rise from the portrait are the single other warm colour.

## Typography

**Display Font:** Lora (with Be Vietnam Pro, Georgia, serif)
**Body Font:** Be Vietnam Pro (with Inter, system-ui, sans-serif)
**Label Font:** Be Vietnam Pro, set small in uppercase with open spacing
**Handwriting Font:** Caveat (with Segoe Script, cursive)
**Mono Font:** JetBrains Mono (with ui-monospace, monospace)

**Character:** Lora in italic gives titles and section headings a literary, slightly informal voice. Be Vietnam Pro carries the reading text in Vietnamese and in English alike and, set small in uppercase, the dates and labels. Caveat adds a few words by hand where the owner speaks in an aside.

### Hierarchy

- **Display** (Lora italic 600, clamp(2.5rem, 6vw, 4.6rem), line-height 1.05, letter-spacing -0.02em): the page title on the sky, balanced over its lines. The home page sets the name larger (clamp(2.75rem, 7.4vw, 5.6rem)); a post sets its title a step smaller (clamp(2.1rem, 4.6vw, 3.3rem), line-height 1.12), because post titles run long.
- **Headline** (Lora italic 600, clamp(1.75rem, 3vw, 2.1rem), line-height 1.25): section headings, each behind its small sun. The year headings of the publications and the section headings of the CV are a step smaller (clamp(1.6rem, 2.6vw, 1.9rem)).
- **Title** (Lora italic 600, clamp(1.35rem, 2.4vw, 1.6rem), line-height 1.25): the title of a post in the blog's list. Card titles, the name in the navigation bar (1.35rem) and the copyright line in the footer (1.05rem) share the italic and the weight.
- **Title Sans** (Be Vietnam Pro 600, 1.05rem, line-height 1.4): the title of a paper or of a CV entry, where many titles stand close together.
- **Body** (Be Vietnam Pro 400, 1rem): running text, held to 72ch on pages. A post sets it at 1.06rem with line-height 1.7 in a column 44rem wide. Descriptions under a title stop at 60 to 62ch.
- **Nav** (Be Vietnam Pro 500, 0.92rem, letter-spacing 0.04em): the tabs. The current tab is 600.
- **Label** (Be Vietnam Pro 600, 0.78rem, letter-spacing 0.06em, uppercase, tabular figures): dates, the line of facts under a post title, tag capsules, the heading of a post's contents. A smaller cut (0.7rem) labels the capsule buttons.
- **Hand** (Caveat 500 to 700): the nickname beside the name (0.62em of the title, 700, turned by -4deg), the blog's tagline (1.6rem), the line above the contact buttons (clamp(1.6rem, 3vw, 2rem)), the cue under the portrait (1.75rem).
- **Mono** (JetBrains Mono 400, 0.86rem, line-height 1.65 in blocks): code.

### Named Rules

**The Italic Serif Rule.** Lora italic at weight 600 is the voice of titles and section headings. Running text is never set in it.

**The Handwriting Rule.** Caveat is for an aside of a few words. It is never used for body text, labels or headings.

**The Label Cut Rule.** Dates and metadata share one cut: Be Vietnam Pro 600, 0.78rem, uppercase, 0.06em letter-spacing, in the accent. A new kind of metadata takes that cut too.

## Layout

The page is a single centred container (1000px at most, `max_width` in `_config.yml`). The body is a column as tall as the viewport, so the footer rests at the foot of a short page. The page does not pull past its top or bottom edge (`overscroll-behavior-y: none`), so no strip of page colour shows above the sky or below the footer.

**The header.** Each page begins with a header that sits on the sky: the title, and under it a description or a tagline. It has 2.4rem above it and 2.75rem below, where the mounds rise, and the content starts 2.4rem further down. `assets/js/sky.js` fits the band of sky to the header, so the sky ends 20px under it. The home page gives the name more sky (padding of clamp(2.4rem, 9vh, 5.5rem) above and clamp(3.5rem, 11vh, 6.5rem) below) and is the page that shows the sun and the moon.

**The navigation bar.** It is fixed at the top. Over the sky it has no ground of its own; once the page is scrolled it takes the page colour and a hairline under it.

**Lists.** The news, the blog's list, the publications, the entries of the CV and the posts to read next share one model: a first column for the date or label that ends a fifth of the way across (`$list-first-column` in `_sass/_variables.scss`), then the entry. Rows are inset 0.9rem from the edges of their highlight (0.5rem on a phone). Below 576px the first column moves above the entry.

**The home page.** The introduction is a grid: the text, and a portrait column of clamp(13rem, 30%, 18.5rem) that stays in view while the text scrolls. Below 768px the portrait moves above the text.

**Posts.** The text is one centred column (44rem). The contents list is a panel at the head of the text; from 1280px it stands in the margin to the left of the column (14.5rem wide) and follows the reader. On a phone, math wider than the column scrolls inside its own block, and the page never scrolls sideways.

**Rhythm.** A section heading has 3rem above it and 1.2rem below (3.5rem and 1.1rem in a post). Section headings carry no rule; the space does the work.

**Scale of the sky.** The sky is drawn in a unit `--u`, one pixel on a viewport 1440px wide (clamped between 0.56px and 1.15px), so the sun, the clouds and the mounds keep their proportions on every screen.

**Breakpoints.** 576px (lists and the navigation bar change for phones), 768px (the home introduction stacks), 992px (tabs get their full padding), 1280px (a post's contents list moves to the margin).

## Elevation & Depth

The system is flat. Nothing casts a shadow, and nothing is blurred. Depth comes from tone: the sky, then the page under it, then Cloud Paper for a card, then Row Tint for what is under the pointer or set aside.

`box-shadow` appears in the stylesheets only to draw flat shapes: the double frame around the portrait (a 6px ring of Cloud Paper inside a 1px hairline), the 1px inset outline of the current tab when the navigation bar is solid, and the fields of stars. The portrait turns over in three dimensions and still casts no shadow.

### Named Rules

**The No Shadow Rule.** A surface is set apart by its colour or by a 1px hairline, never by a shadow or a blur.

**The Tint Rule.** Hover is a change of tone. A row takes Row Tint, a capsule fills with the accent, a card's border takes the accent. Nothing lifts off the page. The solid button and the back-to-top button are the exceptions: they rise by 1px and by 3px.

## Shapes

The shapes are those of the sky: capsules, discs and rounded rectangles.

- **Capsules** (999px): everything that is pressed and everything that is a cloud. Tabs, buttons, tags, the search field, pagination, the paper badges, the clouds themselves.
- **Discs** (50%): the sun, the dot before a section heading (12px), the dot beside the section being read (8px), the round contact buttons, the theme switch.
- **Panels** (14px): cards, the portrait, the contents panel of a post.
- **Rows** (10px): the tint under a hovered row, code blocks, quotations, folded parts, figures in a post.
- **Inner corners** (8px): an open abstract, the ends of a hovered table row, thumbnails. Inline code has 6px.
- **Borders:** 1px. A hairline around cards and round buttons; Slate Haze around outline capsules. There are no rules between rows. The one rule in a post is a short centred line (4rem wide, 2px).
- **Drawn by hand:** the brush stroke under a page title and under the contact line, and the arrow that points at the portrait. Each is a single SVG path with round ends, filled with the accent.
- **The mounds:** rounded rectangles of several widths and heights on a level base, repeated across the page as a mask. They end the sky and begin the footer. At the foot of the sky they are cut out of it, so that they are the page itself showing through.
- **The pig:** a capsule body, a snout, an ear, four legs and a curl of tail, in the colour of the sun by day and of the moon at night.

## Components

Components are soft and quiet: rounded, flat, and still until the pointer reaches them.

### Buttons

- **Shape:** capsules (999px), or discs for a single icon.
- **Outline capsule** (the actions on a paper: "Abstract", "Paper", "Code", the citation count): transparent with a 1px Slate Haze outline, the small label cut (0.7rem, uppercase), padding 0.2rem 0.8rem. On hover, and while the panel it opens is open, it fills with the accent and its text turns Cloud Paper (0.15s).
- **Solid capsule** (the download in the CV's title): Deep Afternoon Blue with Cloud Paper text, 0.82rem at 600, padding 0.65rem 1.1rem. On hover it takes Afternoon Blue and rises 1px.
- **Round button** (one per place to find the owner): a 3rem disc of Cloud Paper with a hairline, 2.7rem on a phone, its icon the colour of text. On hover and on focus it fills with the accent and its icon turns Cloud Paper.
- **Focus:** a 2px outline in the accent, 3px off the element.

### Chips

- **Tag capsule** (the tags above the blog's list): transparent with a 1px Slate Haze outline, the label cut, padding 0.3rem 0.9rem. The whole capsule is the link; on hover and on focus it fills with the accent.
- **Paper badge** (the short name before a paper): a capsule filled with Deep Afternoon Blue (Pale Moonlit Blue at night), its text Cloud Paper (Twilight Blue at night), 0.72rem at 600.
- **Pagination:** capsules of Cloud Paper with a hairline. Hover takes the accent wash and an accent border; the current page is filled with the accent.

### Cards / Containers

- **Card** (a project): Cloud Paper, a 1px hairline, 14px corners, no shadow. The picture is cropped to 16:9 and the title is in Lora italic. On hover the border takes the accent, the picture grows to 1.045 inside its frame (0.6s), and a 3px line of the accent sweeps out from the centre of the bottom edge.
- **Tinted panel:** Row Tint with no border. The contents of a post (14px corners), quotations, folded parts and code in a post (10px), an open abstract (8px).
- **Portrait frame:** 14px corners, a 1px hairline, and a 6px ring of Cloud Paper closed by a second hairline, which takes the accent on hover.

### Inputs / Fields

- **Search field** (the filter above the publications): a capsule of Cloud Paper with a 1px Slate Haze outline, 0.95rem text, padding 0.55rem 1.1rem, at most 22rem wide. The placeholder is Slate Haze.
- **Focus:** the outline takes the accent, with a 2px ring of the accent wash 1px outside it.

### Navigation

- **Bar:** fixed at the top, with the name on the left in Lora italic and the tabs on the right. It floats on the sky; scrolled, it takes the page colour and a hairline.
- **Tabs:** capsules in the Nav cut, padding 0.5rem 0.95rem. The tab of the current page is a cloud: a Cloud White capsule, at weight 600.
- **Hover:** a paler cloud (Cloud White at 55%) appears under the tab and glides from tab to tab as the pointer moves along the bar (0.3s, `cubic-bezier(0.16, 1, 0.3, 1)`). It exists only where the device has a pointer that hovers.
- **Theme switch:** a 2.25rem disc with the same pale cloud on hover; its icon turns by 18deg.
- **Phones:** below 576px the tabs fold into a menu, and the bar is solid while the menu is open.

### Lists

- **Row:** a first column in the label cut and the accent, then the entry in Dusk Indigo. No rule above or below. The row under the pointer takes Row Tint with 10px corners (0.2s).
- **Entry links:** a title in a list is the colour of text. On hover it turns to the accent, or a thin accent underline (0.08em) draws itself from the left.
- **Every row alike:** the newest entry of a list looks like the others.
- **The blog's list:** a pig trots in from the left margin beside the row under the pointer.

### Section Heading

Lora italic behind a 12px disc, 0.7rem apart: Sun Peach by day, Moon Cream at night. It is the same disc as the sun in the sky. The headings of a page, of a post, of the years on the publications page, of the project categories and of the CV all carry it.

### Page Title

The title stands on the sky in Lora italic. Under it runs a brush stroke in the accent at half strength (2.7em long, sized in em so that it keeps its proportion to the title), and on the stroke walks the pig, rocking gently (a 2.8s loop). The pig hops once when the pointer reaches the header. On the home page the nickname follows the name in Caveat, raised and turned a little, as if added by hand.

### The Sky

A band of solid sky colour behind the page header, with nothing in it that is not a flat shape.

- **Clouds:** groups of capsules that drift from left to right, each at its own slow pace. Near clouds are Cloud White, far ones Far Cloud.
- **Sun and moon** (home page): a large disc of Sun Peach, a little more than half of it above the clouds. In the dark theme it sinks below the mounds, gathering speed (0.65s, `cubic-bezier(0.5, 0, 0.9, 0.5)`), while a crescent of Moon Cream rises (0.9s, `cubic-bezier(0.16, 1, 0.3, 1)`). The crescent is a disc with its bite cut out by a mask, so that the sky shows through the bite.
- **Stars** (night): small dots that start below the navigation bar, so that none sits among its words, and twinkle slowly. On the home page a shooting star crosses now and then.
- **The mounds:** the page colour rising into the sky, so that the header runs into the content.
- **Rest:** the sky stops moving while it is out of view, and all motion stops for a reader who asks for reduced motion.

### Portrait Card

The portrait on the home page is a two-sided card. A click turns it over to the next photo (0.7s). Under the pointer it leans by 7deg, a hint that it turns, and under it a cue written in Caveat, with an arrow drawn by hand, nods towards it until the card has been turned once. When a photo marked for it comes up, hearts rise from the card and fade: flat hearts in rose (#e4476a), pink (#f58ea2) and white, each with an outline so that it stands apart from the photo.

### Footer

Night at the foot of the page. The ground is Dusk Indigo (Deep Night in the dark theme), the mounds rise from its top edge, and a few stars sit on it. The copyright line is in Lora italic with the pig at its end, and the credits are in small sans-serif text with underlined links.

### Post Furniture

- **Facts:** under the title, one line in the label cut: the authors, the date, the tags, with a dot between neighbours.
- **Contents:** a tinted panel at the head of the text, or a list in the left margin on a wide page. The section being read takes the accent and the small sun.
- **Citations:** `[n]` in the label cut and the accent, linked to its entry. The references are one numbered list with hanging numbers; the entry a reader jumps to is tinted.
- **Tables:** no rules. The header row is in the label cut and Slate Haze, and the row under the pointer is tinted.

## Do's and Don'ts

### Do:

- **Do** take every colour from the custom properties in `_sass/_themes.scss`, and check the result in both themes.
- **Do** build new shapes from capsules (999px), discs and rounded rectangles (14px for a panel, 10px for a row) in one solid colour.
- **Do** set the rows of a list apart by space, and show the row under the pointer with Row Tint and 10px corners.
- **Do** start every page with a header on the sky: the title in Lora italic over the brush stroke and the pig.
- **Do** set dates and metadata in the label cut: Be Vietnam Pro 600, 0.78rem, uppercase, 0.06em letter-spacing, in the accent.
- **Do** give section headings the small sun and space above them (3rem), and nothing else.
- **Do** hold running text to its measure: 72ch on a page, 44rem in a post.
- **Do** keep motion slow in the sky and short elsewhere (0.15s to 0.3s for a state), stop it out of view, and honour `prefers-reduced-motion`.
- **Do** check a phone width: the first column of a list moves above its entry, and nothing makes the page scroll sideways.

### Don't:

- **Don't** use gradients, glows, drop shadows, blur, or painterly and textured effects.
- **Don't** draw rules between the rows of a list or under a heading.
- **Don't** cut the header off from the content with a straight edge or a band of another colour. The mounds join them.
- **Don't** style one entry of a list apart from its neighbours, the newest included.
- **Don't** use Sun Peach or Moon Cream for text or for a button.
- **Don't** add a second accent hue. What can be acted on is Afternoon Blue by day and Moonlit Blue at night.
- **Don't** set running text in Lora italic or in Caveat.
- **Don't** let a decorative shape sit among the words of the navigation bar or of a title.
