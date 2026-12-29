# Design

The final design for Finestra Bangladesh, approved by the client in December
2026. It covers every page: Home, Shop, a page per product, About, and the 404.
Anything new on the site follows this file.

## The world

A painted shop sign on a white wall: a yellow signboard with zigzag teeth across
the top, a black footer whose teeth rise to meet the page, and white between
them for the products. Heavy black keylines, sign lettering and plates printed
slightly out of register come from Dhaka's hand-painted panels and banners.

## Colour

Three tones, all from the brand guideline, and no fourth. No greys, no tints, no
faded text. Roughly 60% white, 20% yellow, 10% black, the rest photographs.

| Token | Value | Role |
| --- | --- | --- |
| `--color-tin` | `#ffffff` | The ground of every page. |
| `--color-plate` | `#f8be14` | The sign, buttons, prices, the selected filter, stops on the route, offsets behind products. |
| `--color-ink` | `#000000` | Lettering, keylines, section rules, the hero, the footer. |

The one exception is the Spin & Win dialog, which dims the page behind it.

### Role tokens

Components never name a colour for text or rules on the page; they read role
tokens, which each scope resolves:

| Token | Role |
| --- | --- |
| `--ground` | The surface under the element. |
| `--ink` | Display lettering, fills, and marks. Headings take it by default. |
| `--text` | Running text: body copy, prices, notes. The body takes it. |
| `--hair` | Keylines and rules. |
| `--reg` | The misregistered plate behind a mount or frame. |
| `--btn-reg` | The same behind a lozenge button: ink on white, white on yellow and on the black hero. |
| `--rim` | The page's own contrasting mark, carried into a tin plate for its offset and focus ring, which are drawn on the surface around it. |

### Surfaces

White is the default (`:root`). Two surfaces re-declare the role tokens so
anything placed on them letters itself correctly:

- `.field-plate`: yellow. The sign, the values panel, the current stop on the
  timeline, recommendations, the Spin & Win dialog.
- `.tin-plate`: a white mount with a keyline, for customers' screenshots.

Use these, not a background utility, for a yellow area. The hero and the footer
are the only black areas; their styles are in `components/home/home.module.css`
and `components/chrome/chrome.module.css`.

| Page | Top to bottom, between the yellow sign and the black footer |
| --- | --- |
| Home | full-bleed photo hero, shelf rail, two hands, reviews (once real), closing motto |
| Shop | title, sticky filters, count and sort, grid |
| Product | the broadside, the rest of the category, how to order |
| About | banner, route at a glance, route stop by stop, range and values, channels |
| 404 | message and a way back |

Sections are divided by a 3px black rule. Zigzag teeth appear in two places only:
yellow hanging from the sign, black rising from the footer.

Prices are a **sticker** (`price-sticker`): yellow, ink keyline, ink numerals.

There is one theme, light, and no switch.

### Contrast

Yellow on white is 1.7:1 and is never text on white. Yellow letters only black
(12.3:1). Running text is black on white (21:1), black on yellow (12.3:1), or
white on the black hero and footer (21:1).

## Type

Three hands, as a banner painter uses three hands on one board.

| Token | Face | Role |
| --- | --- | --- |
| `--font-banner` | Bungee | Painted display. Headlines, nav, buttons, product names. |
| `--font-script` | Yellowtail | The painter's script. Wordmark and tagline only. |
| `--font-block` | Bricolage Grotesque | Prices, running text, controls. |

**Gellatio** (logo) is self-hosted from `app/fonts/` behind `--font-logo` and
sets the header wordmark (`logo` utility). Bungee and Yellowtail stand in for
the rest: **Brittany** (tagline, statement) is commercial and was not supplied.
Repointing `--font-banner` and `--font-script` in `app/globals.css` swaps the
brand voice without touching a component.

Display tracking sits at `-0.025em`. The hero headline holds two lines at every
breakpoint; that is a constraint on the type scale, not on the copy.

## Structure

The plate is the only structural unit: a square panel inside a 3px black keyline.
Sections run the full width, with content starting at the left edge. The closing
motto is the one centred piece: a single line held inside 12.5% margins, then the
ordering note, then the button.

Radii: everything square, with one documented exception. Chips and the primary
lozenge are full pill, because a painted button on a rickshaw panel is a
lozenge. There is no middle radius.

Layout families: full-bleed photo hero, horizontal shelf rail, full-width diptych,
customers' strip, route board, closing banner, footer plate, the broadside,
and the timeline. Each is used once per page. The shelf rail appears on two
routes.

The **route board** (`app/about/RouteBoard.tsx`) is the story at a glance,
four stops across, straight under the About banner. The timeline below it
then tells the same route in full; the two overlap on purpose for now.

The **customers' strip** (`components/home/Reviews.tsx`) is social proof in
the customers' own words: Instagram chat screenshots on white mounts,
running past as a slow strip, then Facebook recommendations, each a yellow plate
under an ink strip (yellow mark, white words). Its heading is lettered in two
hands, block then script, as a banner painter would set it.

The **timeline** (`app/about/Timeline.tsx`) is the route board run vertically
and in full: years lettered large as the markers, a black thread, painted
yellow stops, the stop the visitor is standing at (the website) drawn as a
yellow field panel, and a dashed run past the last stop because the route has
not finished.

The **broadside** is the product page: one sheet inside one unbroken ink keyline,
split into the frames on the left and the particulars column on the right, with
the delivery and payment band run across the foot of the same frame. It follows the
diptych's rule rather than the catalogue plate's, because a product and its price
are not two objects and so are not two frames. The particulars column centres
itself against the frames rather than sitting to the top of a taller pane, and
ends in the handoff.

The **shelf rail** is the one family deliberately repeated: the homepage runs it
for the week's shelf and a product page runs it for the rest of that category. It is
one component, `components/products/ProductRail.tsx`, so the repeat cannot drift.

No eyebrows anywhere. Headings carry their own weight.

## Registration

The signature interaction. Elements sit with their second plate misregistered
5px behind the first, as a hand-pulled two-colour print does. Hover widens the
offset to 7px. Press snaps the plates into register and the offset collapses to
zero. One rule, defined once as `@utility reg-plate`, applied to every control
identically. `--reg` comes from the surrounding scope so the offset is always
the plate that contrasts.

## State

State is a mark, never a hue, so yellow stays the brand's voice instead of
becoming a status light.

- Selected filter: the chip fills yellow. The filter lives in the address, so
  every filtered shelf has a link of its own.
- Chosen frame: a yellow offset behind the thumb. Unchosen frames are not faded.
- Sold out: a painted band struck across the plate.
- Current route: an ink underscore under the nav word.
- Loading: an ink ring with a yellow arc turning. On a product page it sits over
  the photo and in the pressed option until the new photo arrives.

## Motion

The hero's lettering lifts into place a line at a time, once, on load. It is
written in CSS, so reduced motion and a failed script both land on the finished
page.

Three things move continuously, all texture rather than a second authored
moment:

- **The teeth** under the sign and above the footer read the one shared
  `chevron-band` utility, which crawls sideways at a steady pace, reversed
  in direction from its first pass. It never touches a plate or a letterform,
  so it reads as the print feed running, not as a second hero.
- **The shelf rail** creeps sideways on its own, always. The product list
  renders as several back-to-back runs (only the middle one exposed to
  assistive tech); the rail rests in the middle run and wraps by exactly one
  run, measured plate to plate, so there is nothing to see. It holds still
  only while a visitor is actually pressing and dragging it — hovering never
  stops it — and can be dragged either direction: by mouse, or on touch by
  the phone's own native swipe, momentum included.
- **The customers' strip** slides its screenshots left at about the rail's
  pace, as a seamless loop. It stops under a hovering pointer, while a finger
  is held on it, while keyboard focus is inside it, and when its Pause button
  is pressed (it stays paused until pressed again).

Registration snap answers a press. Product photographs do not move: they
are in their true colour from the first frame, everywhere.

**Spin & Win** opens from the sign and from the footer, on every page. There is no
floating badge.

`prefers-reduced-motion: reduce` turns all of it off — the hero print-in, the
chevron crawl, the rail's creep-and-drag system, and the
customers' strip — each gated behind the same media query in CSS or
JavaScript. The rail still scrolls by hand under reduced motion (trackpad,
touch, scrollbar), just without the auto-creep or the custom drag, and the
customers' strip becomes a plain row that scrolls by hand.

## Photography

Every photograph is shown as it is, in true colour, with no screen, tint, or
black-and-white treatment: a customer has to see a product's real colour
before ordering it. Product photographs sit inside a black keyline. The hero fills
its whole section, hands to the right and words on the dark side. Every homepage image resolves through
`lib/images.ts`, a single swap point. Review screenshots are the customers'
own and are never altered.

A product page wants more than one frame and Finestra has photographed none of
these products, so the frame rail is the product's own stand-in shot followed by two
stand-in frames held per category in `PRODUCT_FRAMES`. Frames are matched to the
lead shot by photograph rather than by URL, because the two are requested at
different widths. Replacing the per-product shots fills the rail without touching
a component.

## Browser surfaces

Selection, scrollbar track and thumb, and focus rings are themed from the
palette. Prices and sizes use tabular numerals.

## What is placeholder

- `lib/catalogue.ts`: invented products, prices, variants, descriptions, care
  notes, and availability. The products page and every product page state this on
  the surface.
- `lib/images.ts`: openly licensed stand-in photography, not Finestra product
  shots, including the supporting frames on a product page.
- `lib/reviews.ts`: every screenshot and recommendation is a placeholder until
  the client sends the real ones. The file says how to add them.
- `lib/journey.ts`: the About timeline's undated stops are invented and marked
  `placeholder: true`; the file lists what to ask the client.

Placeholders are switched by `lib/placeholder.ts`: under `next dev` they render
with a PLACEHOLDER tag, and a production build drops them, so the live site
shows only what is true. With no real reviews the customers' strip renders
nothing at all.

No customer counts, ratings, stock levels, or press mentions appear anywhere,
invented or otherwise. Delivery charges and times are the client's own, confirmed
in writing, and are kept in `lib/delivery.ts`; anything not confirmed is left off.
