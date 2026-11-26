---
name: VIVA FLONA IPANEMA, Projeto 02
description: A cinematic scroll documentary for the VIVA FLONA IPANEMA sponsorship call, built in the visual system of the reference site quattroprojetos.com.br/viva-flona-ipanema.
colors:
  grafite: "#202722"
  verde: "#18352b"
  verde-2: "#385447"
  areia: "#ede5d7"
  marfim: "#f7f3ea"
  terracota: "#b66b42"
  terracota-btn: "#a35a33"
  terracota-claro: "#d08a60"
  terracota-escuro: "#8c4a28"
  bronze: "#ae8860"
  preto-palco: "#010101"
  branco: "#ffffff"
typography:
  display:
    fontFamily: "Manrope Variable, system-ui, sans-serif"
    fontSize: "clamp(40px, min(7.2vw, 12.5vh), 112px)"
    fontWeight: 300
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Manrope Variable, system-ui, sans-serif"
    fontSize: "clamp(30px, min(5.2vw, 9vh), 78px)"
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  lead:
    fontFamily: "Manrope Variable, system-ui, sans-serif"
    fontSize: "clamp(24px, min(3.3vw, 6vh), 50px)"
    fontWeight: 300
    lineHeight: 1.18
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Manrope Variable, system-ui, sans-serif"
    fontSize: "clamp(24px, min(2.8vw, 5.5vh), 40px)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter Variable, system-ui, sans-serif"
    fontSize: "clamp(16px, 0.9vw + 0.6rem, 19px)"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Manrope Variable, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.24em"
  button:
    fontFamily: "Manrope Variable, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.18em"
  caption:
    fontFamily: "Manrope Variable, system-ui, sans-serif"
    fontSize: "12.5px"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0.04em"
rounded:
  hairline: "1px"
  control: "16px"
spacing:
  pad: "clamp(20px, 5vw, 88px)"
  header: "56px"
  header-mobile: "52px"
  column-gap: "clamp(32px, 6vw, 110px)"
components:
  button-solid:
    backgroundColor: "{colors.terracota-btn}"
    textColor: "{colors.branco}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 28px"
    height: "48px"
  button-solid-hover:
    backgroundColor: "{colors.terracota-escuro}"
  button-ghost:
    backgroundColor: "rgba(10, 18, 14, 0.35)"
    textColor: "{colors.branco}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 28px"
    height: "48px"
  button-ghost-hover:
    backgroundColor: "rgba(247, 243, 234, 0.16)"
  button-header:
    backgroundColor: "{colors.terracota-btn}"
    textColor: "{colors.branco}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "38px"
  tab:
    textColor: "{colors.marfim}"
    padding: "20px 0"
    height: "44px"
  choice-pill:
    textColor: "{colors.marfim}"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "40px"
  choice-pill-checked:
    backgroundColor: "{colors.marfim}"
    textColor: "{colors.grafite}"
  message-preview:
    textColor: "{colors.marfim}"
    rounded: "{rounded.control}"
    padding: "12px 16px"
  conceptual-label:
    backgroundColor: "{colors.terracota-btn}"
    textColor: "{colors.branco}"
    padding: "6px 10px"
---

# Design System: VIVA FLONA IPANEMA, Projeto 02

## Overview

**Creative North Star: "The Reference, Re-Shot"**

This system is not a new world. It is the user's own reference site (quattroprojetos.com.br/viva-flona-ipanema, source at `C:\Projetos\Flona\viva-flona3`) applied to the Projeto 01 content. The user pinned it: same fonts, same colours, same grounds, same animations. Anything that disagrees with the reference is a defect in this build, not a variation. Where this file and the reference disagree, check the reference first.

The page is a scroll documentary. It runs in seven numbered chapters on dark forest and graphite grounds, with one warm interval on sand. Photographs fill the screen on sticky stages while scrubbed GSAP timelines zoom, crossfade, clip and recolour them. Type is large, light and quiet: Manrope at weight 200–300 with tight negative tracking, set over photographs or flat grounds. Uppercase tracked labels number each chapter. Terracota is the single warm accent. It appears on buttons, progress fills, the active tab rule and the scroll rail's current tick, and never as a large field. Density is low. Each viewport carries one idea.

The page is a sponsorship invitation, not a storefront. There are no quota tiers, no counterparts, no summed investment figure and no footer. The page ends inside the closing scene with a WhatsApp invitation.

**Key Characteristics:**
- Grafite and verde grounds with one areia interval, switched by scroll rather than by section borders.
- Manrope 200–300 display over full-bleed photography. Inter for reading text.
- Terracota as the only accent, with three contrast-tuned text variants.
- Sticky stages 180–580vh tall, driven by scrubbed timelines. Reduced motion keeps the sequence but drops all distance.
- 16px-radius uppercase tracked controls. Everything else is square, built from hairline rules.

## Colors

The palette is forest and earth: graphite and deep green grounds, sand and ivory paper, one terracota accent, all taken from the reference's tokens.

### Primary
- **Terracota** (`terracota`): the system's single accent. Used for the active tab underline, the steps-rail fill, the scroll rail's current tick, focus outlines, the rule before the PRESERVAR subtitle, and `::selection`. It is never used as text, because it fails AA on every ground the page has (3.76:1 on grafite, 3.27:1 on verde). The variants below cover text.
- **Terracota Button** (`terracota-btn`): solid button fill and the skip link, with white text at 5.16:1. Also the fill of the "Imagem conceitual" label.
- **Terracota Claro** (`terracota-claro`): terracota for text on dark grounds. Used for kickers, tab numerals, impact numerals, and the numerals of steps and captions. It measures 5.45:1 on grafite and 4.73:1 on verde.
- **Terracota Escuro** (`terracota-escuro`): terracota for text on light grounds. Used for kickers under `[data-theme="light"]` and the memória kicker after the ground turns to sand (5.37:1 on areia). It is also the solid button's hover fill.

### Secondary
- **Verde** (`verde`): the deep forest ground of the programme chapter (PRESERVAR and the three axes) and the closing invitation's wash (opacity 0.86 settling to 0.74 over the photo).
- **Verde 2** (`verde-2`) and **Bronze** (`bronze`): reference tokens. They are declared in `:root` but not used by any rule in this build. They are kept so that future surfaces draw from the reference palette rather than inventing new mid-tones.

### Neutral
- **Grafite** (`grafite`): the page's base ground and the html/body background. It carries the hero's end-state, the details chapter, the project board, impact and institutions. It is also the body text colour on light grounds.
- **Areia** (`areia`): the one warm paper ground (território). The memória stage animates into it. Also used as a soft label colour on dark grounds (legends, message label, the project board's non-numeric values).
- **Marfim** (`marfim`): text on all dark grounds, the light header's tint, and the checked fill of the radio pills.
- **Preto Palco** (`preto-palco`): a literal near-black behind the PRESERVAR stage before verde clips in, and behind project figures. The details frames use `#111`.
- **Branco** (`branco`): text on terracota buttons and labels, and the ghost button's 1px border.

### Named Rules
**The One Accent Rule.** Terracota is the only chromatic accent. It marks state and progress (current tick, active tab, filled rail, focus, primary action) and nothing decorative is allowed to borrow it.

**The Text-Variant Rule.** Base `terracota` is never set as text without passing AA on its ground. Use `terracota-claro` on grafite or verde, `terracota-escuro` on areia or marfim, and `terracota-btn` under white text.

## Typography

**Display Font:** Manrope Variable (with system-ui, sans-serif)
**Body Font:** Inter Variable (with system-ui, sans-serif)

**Character:** Manrope carries every voice above the body: thin, wide display at 200–300, and 600–700 tracked caps for labels and controls. Inter sets reading text at a generous 1.65 line height. Both fonts are self-hosted through Fontsource.

### Hierarchy
- **Display, `t-hero`** (300, `clamp(40px, min(7.2vw, 12.5vh), 112px)`, 1.02, −0.035em): the h1, project names on the board, the impact statement and the closing title. Scene overrides only adjust the clamp (for example the closing at up to 88px). The PRESERVAR bridge word uses the same face at weight 200, uppercase, tracked +0.02em.
- **Headline, `t-chapter`** (300, `clamp(30px, min(5.2vw, 9vh), 78px)`, 1.05, −0.03em): chapter h2s.
- **Lead, `t-lead`** (300, `clamp(24px, min(3.3vw, 6vh), 50px)`, 1.18, −0.02em): the hero's second and third scene lines.
- **Title, `t-sub`** (400, `clamp(24px, min(2.8vw, 5.5vh), 40px)`, 1.15, −0.02em): subsection heads. Often set to 300 in context (impact head, fiscal head, details title). As step titles it becomes uppercase, +0.06em, up to 56px.
- **Body** (Inter 400, `clamp(16px, 0.9vw + 0.6rem, 19px)`, 1.65): reading text. `.body-text` caps it at 36ch. Secondary paragraphs drop to 0.8 opacity rather than to a smaller size.
- **Kicker / Label** (Manrope 600, 12px, 0.24em, uppercase): chapter labels in the reference's form "02 — Um patrimônio brasileiro". Data labels on the board use 11px at 0.2em.
- **Button** (Manrope 700, 12px, 0.18em, uppercase).
- **Caption** (Manrope 500, 12.5px, 1.5, 0.04em, 0.75 opacity): figure captions and institutional notes.

### Named Rules
**The Light-Display Rule.** Display sizes never go above weight 300 (200 for the bridge word). Weight 700–800 appears only in tracked caps (buttons, tabs, the closing brand line) and in the outlined background words.

**The Chapter-Number Rule.** A kicker is the reference's chapter label: a two-digit chapter number, an em dash and the chapter name. It is the only eyebrow form this system uses. Free eyebrows above headings are not part of the system.

**The Tabular Rule.** PRONAC numbers and currency use `tabular-nums lining-nums` (`.tnum`).

## Layout

- **Gutter:** one fluid side padding, `pad`, on every section and on the header. There is no centred max-width container. Text blocks are held by `ch` widths (24–36ch, 12–20em for display).
- **Two-column split:** content sections use asymmetric grids: 5fr/7fr (território, impact, project board, fiscal band) or 6fr/5fr (programme, institutions), with a `column-gap` of `clamp(32px, 6vw, 110px)`. Both collapse to one column at 1100px. Sticky left heads (`top: 22vh`) become static there.
- **Details triptych:** three equal 9:16 columns inside `clamp(1200px, 62vw, 1500px)`. The centre column drops 72px. It becomes one 420px column under 768px.
- **Vertical rhythm** is set in viewport units: section padding of 12–22vh, 16vh between steps (12vh on mobile), 8–10vh before the board and the fiscal band. Short laptops (`max-height: 760px`, ≥768px wide) get a tightened variant.
- **Breakpoints:** 1100px (single column), 767px (mobile: header 52px, shorter stages, wrapped tabs, full-width buttons), 480px (header CTA shrinks), `max-height: 420px` (scroll rail hidden).

### Ground sequence

Grounds change by scroll, not by bordered blocks. The header follows each section's `data-theme`. Where a section carries `data-theme-to` and `data-theme-at`, the header flips at that fraction of the section's progress.

| Ch. | Section | Ground | Header tone |
|---|---|---|---|
| 01 | Hero (580vh stage) | Real Fábrica photo → Casa da Guarda photo → grafite cover | dark, transparent with top gradient until the grafite cover lands |
| 02 | Memória (300vh stage, overlaps hero by −100vh) | grafite → **areia** (stage background tween) with the salão photo clipping into a frame | dark → light at 0.5 |
| 02 | Território | areia, outlined words behind | light |
| 02 | Detalhes | grafite | dark |
| 03 | PRESERVAR bridge (180vh stage) | preto-palco, with verde clipping up from the bottom | dark |
| 03 | Programa | verde | dark |
| 04 | Três projetos | grafite | dark |
| 05 | Impacto (300vh stage) | landscape photo under a grafite shade from 0.2 to 0.78 and then 1 | dark |
| 05 | Impactos | grafite | dark |
| 06 | Estrutura institucional | grafite | dark |
| 07 | Convite final (200vh stage) | photo under a verde wash | dark |

The header is fixed, 56px tall, with logo left and CTA right. Its tint is a `::before` layer with a 16px blur and 1.15 saturation: `rgba(16,28,22,0.78)` when dark, `rgba(247,243,234,0.82)` with grafite text when light. Tone changes ease over 0.4s. The scroll rail reads `:root[data-tone]` and inverts with it.

## Elevation & Depth

The system is flat. There are no box shadows on surfaces. Depth comes from three sources: photographs under gradient shades, translucent blurred layers (header, sticky tab selector at `rgba(32,39,34,0.9)`, ghost buttons), and parallax scale (1.0 to 1.2) on sticky stages.

### Shadow Vocabulary
- **Hero text halo** (`text-shadow: 0 2px 40px rgba(0,0,0,0.25)`): only on the hero h1 over the photo.
- **Scene-3 vignette** (`radial-gradient(closest-side, rgba(10,18,14,0.62), transparent)`): behind right-aligned lead text over a bright photo.
- **Rail lift** (`filter: drop-shadow(0 0 2px rgba(0,0,0,0.45))`): keeps the scroll ticks legible over photographs on dark tone. It is removed on light tone.

### Named Rules
**The Shade-Not-Shadow Rule.** Legibility over photos comes from gradient shades and colour washes (`hero__shade`, `spi__shade`, `fim__wash`), never from cards or drop shadows behind text.

## Shapes

- **Controls are 16px-rounded.** This covers solid and ghost buttons, the header CTA, the skip link, radio pills and the WhatsApp message preview. Nothing else is rounded.
- **Everything else is square.** Photos, frames, the board's figure and the conceptual label have no radius.
- **Hairlines carry structure.** 1px rules at `rgba(247,243,234,0.16)` on dark and `rgba(32,39,34,0.25)` on light divide the board, the data list, the impact list and the institutions' government row. The hero's meta block opens with a `0.4` marfim hairline.
- **Clip-path is a shape tool.** `inset()` reveals open frames from the bottom (território map, PRESERVAR verde) or from the top (details). The memória photo shrinks from full-bleed to an inset frame: `inset(13% 45% 13% 7%)` on desktop and `inset(50% 6% 7% 6%)` on mobile.

## Components

### Buttons
Tracked, uppercase and quiet. They read as labels that can be pressed.
- **Shape:** 16px radius, minimum height 48px, 28px side padding. Manrope 700 12px, 0.18em, uppercase, white text.
- **Solid:** `terracota-btn` fill, hovering to `terracota-escuro`. This is the primary action: header CTA, "Tenho interesse neste projeto", "Solicitar proposta de patrocínio".
- **Ghost:** 1px white border over `rgba(10,18,14,0.35)` with a 16px backdrop blur, hovering to `rgba(247,243,234,0.16)`. Used for secondary actions over photos: "Conheça os projetos", "Entrar em contato por e-mail".
- **Header CTA:** 38px tall, 18px side padding, 11px at 0.16em. Under 480px it shrinks to 12px padding and 10px type.
- **Transitions:** background, border and colour over 0.25s ease. Focus uses the global 2px terracota outline at a 3px offset.
- **Mobile:** closing action buttons go full width.

### Scroll rail (signature)
- 25 hairline ticks (34px × 2px, 1px radius) fixed on the right edge. The rail spans 50% of the viewport below the header and is centred in that space. It is `aria-hidden` and does not take pointer events.
- Each tick's length is `scaleX` along a Gaussian (σ = 3.2 ticks, minimum 0.235) around document scroll progress. Progress is eased at 0.16 per frame on the GSAP ticker. Under reduced motion it snaps.
- States: ticks before the current one at 0.78 marfim, after it at 0.34, and the current tick in terracota. On light tone the ticks switch to grafite at 0.7 and 0.28.
- Ticks narrow to 26px at 1100px and 14px at 767px, and the rail sits 4px from the edge on mobile. It is hidden below 420px of height.

### Project board (signature)
The reference's tier selector, turned into a selector of three projects.
- **Sticky selector:** sticks under the header (`top: header`) on a blurred grafite band between two hairlines. Tabs are Manrope 700, 13–16px, 0.2em, uppercase, preceded by a terracota-claro numeral ("01"). Inactive tabs sit at 0.55 opacity (0.85 on hover). The active tab is full opacity with a 2px terracota underline that scales in over 0.4s, `cubic-bezier(0.2,0.7,0.2,1)`. It is a full ARIA tablist with arrow, Home and End keys. On mobile the tabs wrap instead of scrolling.
- **Panel:** 5fr/7fr. On the left: a vocation kicker, the project name in display type, the description at 34ch, then a label-row list. The figure sits on the right at 3:2 on preto-palco. The panel enters with a short 8px rise and fade (0.32s), which becomes a fade only under reduced motion.
- **Label rows:** each row is a grid with an uppercase 11px label left and a value right, Manrope 600, between hairlines. Labels are "PRONAC", "Investimento total previsto" and "Mecanismo". Numbers are tabular. On mobile the value stacks under the label, left-aligned.
- **Fiscal band:** a split block between hairlines below the board. Its note states that values are total project investment, not quotas.

### Steps rail
- A 1px vertical line at 0.16 marfim, with a terracota fill that scales on Y from the top as the list scrolls (scrubbed).
- Each step starts at 0.12 opacity, shifted 14px left, and comes forward in sequence. A step has a `terracota-claro` numeral (12px, 0.24em), an uppercase light title and a 30ch paragraph.
- Used twice: the programme's three axes on verde, and the institutional chain on grafite. The chain adds white logos at 52px height between title and text.

### Giant outlined words
- Manrope 800, uppercase, −0.04 to −0.05em, transparent fill with a 1px `-webkit-text-stroke` at 0.14 grafite (areia ground) or 0.16 marfim (dark ground). They are `aria-hidden` and ignore pointers.
- Território: three stacked words ("História", "Indústria", "Floresta") at `clamp(80px, 13vw, 230px)`. They drift horizontally in alternate directions, scrubbed across the section. On mobile they are 22vw with stroke at 0.08.
- Detalhes: one word per column ("Ferro", "Pedra", "Memória") sitting just above each photo. They are hidden on mobile.

### Closing invitation: radio pills and message preview
- **Legend:** 11px, 0.2em, uppercase, areia: "Projeto de interesse".
- **Pills:** a native radio input hidden over a 40px, 16px-radius span with a 1px border at 0.55 marfim and Manrope 600 13px text. The border goes full marfim on hover. Checked pills fill marfim with grafite text. Keyboard focus draws a terracota-claro outline. The options are "Todos os projetos" plus the three projects, and choosing a project on the board pre-selects its pill.
- **Message preview:** a 16px-radius box with a 0.3 marfim hairline border, holding a 10.5px areia label "Mensagem pelo WhatsApp" above the exact prefilled message (14px). It is `aria-live="polite"`, so it updates with the selection.
- **Actions:** a solid WhatsApp button and a ghost e-mail button, 10px apart.

### Contacts
An `<address>` with one item per line, in order: name · organisation, then "WhatsApp" with the linked number, then "E-mail" with the linked address. The text is 14.5px (13px on mobile). Links are 600 weight and underlined with a 3px offset.

### Navigation
There is no menu. The fixed header holds only the logo (a link back to the top) and the sponsor CTA. Jumps happen through `goToClosing()`, which scrolls to the end of the closing stage so the invitation arrives already revealed. Focus entering the closing early triggers the same jump. A terracota skip link appears on focus.

## Motion

Motion is the reference's grammar, carried over unchanged.

- **Sticky stages:** `position: sticky; height: 100svh` inside sections 180–580vh tall (hero 580, memória 300, impacto 300, closing 200, PRESERVAR 180; shorter on mobile and under reduced motion). The CSS sticky stage replaces GSAP pinning.
- **Scrubbed timelines:** one `gsap.timeline` per stage with `ease: "none"` defaults and `scrub` of 0.5–0.6. Individual entrances use `power2.out` or `power3.out`. Timelines end with an empty `.to({}, …)` hold so the final state has time to be read.
- **Image moves:** a slow scale on stage photos (1 to 1.2 in the hero, 1.05 to 1.12 in impact), and a crossfade between photos in the hero.
- **Clip-path reveals:** `inset()` tweens for frames and grounds (see Shapes).
- **Ground shift:** the memória stage tweens `backgroundColor` from grafite to areia while the photo shrinks into its frame, and the header flips tone halfway through.
- **Line-rise titles:** the closing title is split into masked lines (`overflow: hidden`), each rising from `yPercent: 115` with a 0.5 stagger.
- **`reveal()`:** the shared non-scrubbed entrance, an opacity 0 → 1 and y 40 → 0 move over 0.9s `power3.out`, triggered at `top 88%` and reversed on scroll-back. Used for heads, copy blocks and list items.
- **`gsap.matchMedia`:** every timeline is registered under `{ motion, reduce, small }`, with `k = motion ? 1 : 0` multiplying every distance and scale. Under reduced motion the same sequence plays with opacity only: no translation, no scale, no clip travel. Stages get shorter, and the scroll cue and rail easing stop.
- **Small loops:** the only continuous animation is the hero's "ROLE" scroll cue line (2.2s).

## Imagery and Logos

- **Sources:** rasters extracted from the official PDF, plus real Casa da Guarda photographs (salão, escada, arco, corredor, fachada, complexo) taken from the reference project. Every shipping raster has a `.json` provenance sidecar.
- **Conceptual image:** the Espaço Multiuso image is a conceptual render. Wherever it appears it carries the "Imagem conceitual" label: 10px, 0.18em uppercase, white on `terracota-btn`, pinned bottom-left of the figure.
- **Logos** are used as supplied, never redrawn or recoloured by CSS. The VIVA FLONA logo sits in the header in colour. Institutional logos (ICMBio, Instituto Cultural Quattro, Lei Rouanet, MinC/Governo do Brasil) appear in their supplied white versions on grafite. They are labelled as institutions, not sponsors.

## Do's and Don'ts

### Do:
- **Do** build new surfaces from the reference site's tokens, type classes and motion grammar. Check `C:\Projetos\Flona\viva-flona3` before inventing anything.
- **Do** use the AA text variants of terracota: `terracota-claro` on grafite or verde, `terracota-escuro` on areia or marfim, `terracota-btn` under white.
- **Do** give every scroll scene a `data-theme` (and `data-theme-to` / `data-theme-at` when its ground changes) so the header and rail follow it.
- **Do** register every timeline in `gsap.matchMedia` and multiply distances by `k`, so reduced motion keeps the sequence with opacity only.
- **Do** keep controls at a 16px radius and all imagery square.
- **Do** label "Investimento total previsto" per project, with tabular figures.
- **Do** label the conceptual image every time it appears.

### Don't:
- **Don't** add quota tiers, counterparts or a sponsorship price table. The reference has tiers (Diamante, Ouro…); this content does not.
- **Don't** add a total-investment band or a summed figure across the three projects.
- **Don't** add a footer. The page ends inside the closing stage.
- **Don't** show the conceptual image without its "Imagem conceitual" label.
- **Don't** recolour, redraw or restyle the VIVA FLONA or institutional logos.
- **Don't** set display type above weight 300, or use base `terracota` as text where it fails AA.
- **Don't** add eyebrows other than the numbered chapter kicker.
- **Don't** pin with GSAP or add box shadows to surfaces. Use sticky stages and gradient shades instead.
