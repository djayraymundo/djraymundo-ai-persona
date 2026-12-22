---
name: DJ Raymundo
description: Portfolio of an automation and AI integrations specialist, drawn as a technical sheet.
colors:
  paper: "hsl(60 23% 97%)"
  ink: "hsl(150 10% 8%)"
  signal: "hsl(8 75% 41%)"
  grid: "hsl(84 10% 91%)"
  wash: "hsl(90 12% 93%)"
  pencil: "hsl(150 5% 31%)"
  rule: "hsl(132 5% 78%)"
  paper-dark: "hsl(165 10% 8%)"
  ink-dark: "hsl(144 11% 91%)"
  signal-dark: "hsl(10 100% 74%)"
  grid-dark: "hsl(163 11% 13%)"
  wash-dark: "hsl(154 11% 12%)"
  pencil-dark: "hsl(147 6% 66%)"
  rule-dark: "hsl(162 9% 21%)"
typography:
  display:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "4.3rem"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "2.6rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Overpass Mono, ui-monospace, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    letterSpacing: "0.08em"
  node:
    fontFamily: "Overpass Mono, ui-monospace, Consolas, monospace"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.375
rounded:
  none: "0px"
spacing:
  grid: "24px"
  gutter: "16px"
  gutter-sm: "24px"
  section: "64px"
  section-sm: "96px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "46px"
  button-primary-hover:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.paper}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "46px"
  button-secondary-hover:
    textColor: "{colors.signal}"
  node:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.node}"
    rounded: "{rounded.none}"
    padding: "12px 14px"
  node-hub:
    textColor: "{colors.signal}"
  tag:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "2px 10px"
---

# Design System: DJ Raymundo

## Overview

**Creative North Star: "The Drawing Sheet"**

The site is a technical drawing of DJ's work. Every surface sits on drafting paper ruled in a fine grid, is framed in ink linework, and explains integrations the way an engineer would: as data-flow diagrams with labelled edges. One red-ink markup color marks what matters (the hub node, availability, hovers), the way a checker marks up a print.

Type is Overpass, an engineering-signage face, with Overpass Mono for the annotations a drawing carries: field names, edge labels, figure and plate numbers. Corners are square everywhere. Depth comes from line weight, never shadow.

Rejected: the dark SaaS card grid with an indigo accent, green-on-black terminals, neon, synthwave, fake typing, scanlines and pixel body fonts.

**Key Characteristics:**
- Drafting paper with a 24px grid in both themes.
- 1.5px ink rules frame every container; dashed rules divide inside them.
- A single red-ink accent, used sparingly.
- Flow diagrams (node, edge, edge label) as the signature device.
- Title-block tables for facts about DJ.

## Colors

Paper, ink and pencil neutrals with a faint green-grey cast, plus one red-ink accent. Tokens are HSL custom properties in `src/index.css`; `.dark` swaps every value.

### Primary
- **Red Ink** (signal / signal-dark): hub node, availability line, field keys in case studies (Problem, Build, Result), every hover, focus outline and text selection. Also serves as `--ring` and `--destructive`.

### Neutral
- **Ink** (ink / ink-dark): text, all frame lines, diagram edges, primary button fill.
- **Paper** (paper / paper-dark): page and every container fill, so frames read as sheets laid on the grid.
- **Grid** (grid / grid-dark): the 24px body grid lines only.
- **Wash** (wash / wash-dark): muted fill behind gallery screenshots.
- **Pencil** (pencil / pencil-dark): secondary text, labels, dashed dividers.
- **Rule** (rule / rule-dark): default hairline border token; containers mostly override it with ink.

### Named Rules
**The One Red Pen Rule.** Red ink is markup, not decoration: one hub per diagram, one availability line per sheet, plus interaction states. If a view shows red on more than a handful of elements at rest, it is overused.

**The Ink Is Primary Rule.** Primary actions are ink, not red. Red arrives only on hover.

## Typography

**Sans:** Overpass (fallback system-ui), weights 400 to 800 loaded. Heavy (800) for headings, regular for running text.
**Mono:** Overpass Mono (fallback ui-monospace, Consolas), weights 400 and 600. The annotation voice.

### Hierarchy
- **Display** (800, 2.4rem phone / 3.75rem sm / 4.3rem lg, line-height 1.02, -0.03em, max 15ch): hero headline only.
- **Headline** (800, 1.875rem phone / 2.6rem sm, -0.03em): section titles via `SectionHeader`.
- **Title** (800, 1.375rem, -0.015em): case-study titles; service titles at 1.125rem.
- **Lead** (400, 1.125rem, line-height 1.625, max ~38rem): hero and contact paragraphs, About prose.
- **Body** (400, 17px, line-height 1.625): case-study fields, section intros.
- **Label** (mono, 0.75rem, uppercase, 0.08em, pencil): `.label` for table headers, field names, group names, figure and plate numbers.
- **Node** (mono 600, 13px): diagram node text; edge labels are mono 0.75rem pencil.

## Layout

- Container `max-w-6xl` (72rem), gutter 16px phone / 24px from sm.
- Sections pad 64px vertically, 96px from sm. Hero clears the fixed 64px nav (pt 96px / 128px).
- Sheets pad generously: 20 to 32px phone, 56px desktop.
- Body grid: 24px squares from two 1px linear gradients; content does not snap to it.
- Breakpoints: Tailwind defaults; `md` (768px) turns flows horizontal, `lg` (1024px) gives About a 1fr / 420px split and the gallery three columns.
- Anchor scroll is smooth with 4.5rem scroll padding, and auto under reduced motion.

## Elevation & Depth

Flat. No shadows anywhere. Hierarchy comes from line weight: 2px for the hub node and sheet corner ticks, 1.5px for frames, nodes, edges and buttons, 1px dashed for internal dividers and the mobile menu rule. Paper-filled containers sitting on the grid supply the only layering.

**The Line Weight Rule.** To raise an element, thicken or redden its line; never add a shadow or a tint.

## Shapes

Square corners everywhere (`--radius: 0px`). Frames are 1.5px ink. The `.sheet` frame adds red corner ticks: 14px L-shapes at 2px, inset 8px at top-left and bottom-right. Hub nodes get a second 1.5px red outline offset 3px. Edges end in solid CSS triangle arrowheads. Images in the title block are grayscale.

## Components

**Sheet** (`.sheet`): a framed drawing. 1.5px ink frame, paper fill, red corner ticks. Used for the hero and contact, the two moments that ask for action.

**Flow diagram** (`.flow`, `.flow-col`, `.node`, `.node-hub`, `.edge`, `.edge-label`): the signature component. Vertical on phones, horizontal from md. Nodes are 1.5px ink boxes with mono 13px 600 text, padding 12px 14px. The hub is red: 2px red border, red text, 1.5px red outline offset 3px. Edges are 1.5px ink lines (44px tall on phones, `--edge` wide on desktop, default 64px) with a 7px arrowhead and a mono pencil label on a paper chip. The hero carries one ("Fig. 1"); each case study carries a three-node flow with `--edge: 150px`. Diagrams are `aria-hidden` with a prose `aria-label` on the figure.

**Buttons** (`.btn`): square, 46px min height (`.btn-sm` 44px, 14px text), 20px horizontal padding, bold, 1.5px ink border. Default is paper fill with ink text; hover turns border and text red. `.btn-primary` is ink fill with paper text; hover fills red. Color transitions only.

**Title block**: a collapsed ink-ruled table (1.5px cells) at the hero's lower right: grayscale portrait spanning three rows, `.label` row headers ("Drawn by", "Title", "Experience"), semibold values, and a red availability row. The About facts list reuses the same anatomy as a `dl`.

**Case study card**: 1.5px ink frame on paper, 48px desktop padding. Problem / Build / Result rows split by 1px dashed pencil rules, keys in red mono uppercase, Result value in bold ink. Tags below.

**Tags / chips**: 1px ink border, mono 0.75rem, 2px 10px padding. Tool chips in the stack section use a 1.5px border, 14px semibold text and a 24px logo on a white square.

**Gallery plate**: button with 1.5px ink frame; 16:10 screenshot on wash with an ink rule beneath; "Plate n" label, bold title, pencil caption. Hover reddens frame and title. Opens a square-framed dialog.

**Navigation**: fixed paper bar, 64px, 1.5px ink bottom rule. Mono uppercase name at left, pencil links that turn red on hover, theme toggle, small primary button. Phone menu drops below a dashed ink rule. All targets are at least 44px.

**Focus**: 2px dashed red outline, 3px offset, on every focusable element.

## Do's and Don'ts

### Do:
- **Do** frame containers with 1.5px ink lines on paper fill, with square corners.
- **Do** explain a build as a flow diagram with exactly one red hub node.
- **Do** use Overpass Mono uppercase (0.75rem, 0.08em) for field names, table headers and figure or plate numbers.
- **Do** separate rows inside a frame with 1px dashed pencil rules.
- **Do** keep primary buttons ink and let red arrive on hover.
- **Do** keep the 2px dashed red focus outline on every interactive element.

### Don't:
- **Don't** add box shadows, gradients (other than the body grid), blur or rounded corners.
- **Don't** introduce a second accent color or use indigo, neon or terminal green.
- **Don't** use red for body text, large fills at rest, or more than one node per diagram.
- **Don't** set a mono label above a headline as an eyebrow or kicker; labels name fields, not headings.
- **Don't** use scanlines, fake typing, pixel fonts or synthwave styling.
