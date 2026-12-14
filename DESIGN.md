# Design

Prototype 1 for Finestra Bangladesh. Written from the built world, not ahead of
it. Homepage, Products, a page per product, and About.

## The world

A two-plate screenprint lettered on a black board, in the grammar of Dhaka's
hand-painted rickshaw panels and cinema banner hoardings: heavy ink keylines, chevron edge
banding, a halftone dot screen, hand lettering, and a cut-out portrait that
breaks its own frame.

Rickshaw painting is polychrome and the brand guideline authorises three
colours, so the world is translated to two printing plates and white tin rather
than recoloured. Black is the ink plate and the board the whole site is
lettered on. Finestra Yellow is the colour plate. White is the tin, and it is a
working tone: the running text, and the mount every product sits on. The
ornamental density, the border grammar, and the painted lettering all survive
the translation; only the extra hues are dropped.

## Colour

Three tones, all from the guideline, each with a job. Yellow carries whole
regions, never scattered accents.

| Token | Value | Role |
| --- | --- | --- |
| `--color-ink` | `#000000` | The ink plate: the page ground, keylines on tin, every mark on the yellow field. |
| `--color-plate` | `#f8be14` | Finestra Yellow, the colour plate: fields, display lettering, keylines on the board, fills, stops. |
| `--color-tin` | `#ffffff` | The tin: running text on the board, and the mount every product sits on. |

Those three are the whole palette: no fourth colour and no tint ramp. Depth
comes from the halftone screen and from plate misregistration, not from greys.
(Secondary text uses opacity on its own tone, which reads as a thinner coat of
the same paint rather than as a grey.)

### Role tokens

Components never name a colour for text or rules on the page; they read role
tokens, which each scope resolves:

| Token | Role |
| --- | --- |
| `--ground` | The surface under the element. |
| `--ink` | Display lettering, fills, and marks. Headings take it by default. |
| `--text` | Running text: body copy, prices, notes. The body takes it. |
| `--hair` | Keylines and rules. |
| `--reg` | The misregistered plate behind a control. |
| `--rim` | The page's own contrasting mark, carried into a tin plate for its offset and focus ring, which are drawn on the page ground rather than on the tin. |

### One board, three tones

The site has one reading, always: ink ground, yellow display lettering and
keylines, white running text. A painter letters a black board that way: the
headline in the colour, the small copy in white. Picked from the use scene,
not from category habit: this audience arrives from a phone, often late.
There is no light mode and no switch; the browser is told `color-scheme: dark`.

Two surfaces sit on the board with their own tokens:

- **The yellow field**, `.field-plate`: a painted yellow panel with ink
  lettering. The sign at the top of every page, the banners, the footer.
- **The tin plate**, `.tin-plate`, the white mount a product, a customer's
  message, or the range sits on. A photograph is always judged against white,
  so a product's colour reads true. The shelf is a row of white mounts on the
  black board, each with a yellow plate offset behind it: all three tones in
  one object.

Each surface re-declares `--ground`, `--ink`, `--text`, `--hair`, `--reg`, and
the halftone dot locally, so components read the same variable names
everywhere and resolve correctly on every surface. This is the one structural
rule to preserve when extending the prototype: **a yellow surface is a
`.field-plate` and a white mount is a `.tin-plate`, never a background
utility.** Headings take `--ink` from the base layer, so a heading inside a
container that sets its own colour with a utility must sit in one of the two
surfaces instead, or it will take the page's ink.

White also draws the route: the thread on the About page's route board and
timeline is `--text`, so it is a white line carrying yellow stops rather than a
yellow line swallowing them.

### Contrast

`#F8BE14` on white is 1.7:1 and is never text on a tin plate: a tin plate
re-declares `--ink` as black, so nothing inside one is ever lettered yellow.
Yellow on black is 12.3:1, so yellow carries display type, fills, and whole
surfaces on the board. White on black (21:1) carries running text, and black
on white (21:1) and black on yellow (12.3:1) carry every mark on the tin and on
the field.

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

The plate is the only structural unit: a square panel inside a 3px keyline
(yellow on the board, ink on the field and the tin).
Nothing is a card. Sections are plates stacked and butted, edged with chevron
banding and floret dot rows.

Radii: everything square, with one documented exception. Chips and the primary
lozenge are full pill, because a painted button on a rickshaw panel is a
lozenge. There is no middle radius.

Layout families: painted banner hero, horizontal shelf rail, framed diptych,
customers' strip, route board, closing banner, footer plate, the broadside,
and the timeline. Each is used once per page. The shelf rail appears on two
routes; the banner hero and the diptych frame are reused on About.

The **route board** (`app/about/RouteBoard.tsx`) is the story at a glance,
four stops across, straight under the About banner. The timeline below it
then tells the same route in full; the two overlap on purpose for now.

The **customers' strip** (`components/home/Reviews.tsx`) is social proof in
the customers' own words: Instagram chat screenshots on white tin mounts,
running past as a slow strip, then Facebook recommendations, each a tin plate
under an ink band (yellow mark, white words). Its heading is lettered in two
hands, block then script, as a banner painter would set it.

The **timeline** (`app/about/Timeline.tsx`) is the route board run vertically
and in full: years lettered large as the markers, a white thread, painted
yellow stops, the stop the visitor is standing at (the website) drawn as a
yellow field panel, and a dashed run past the last stop because the route has
not finished.

The **broadside** is the product page: one sheet inside one unbroken ink keyline,
split into the frames on the left and the particulars column on the right, with
a specification band run across the foot of the same frame. It follows the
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

- Selected filter: a filled check box.
- Chosen frame: an underscore under the thumb, the nav's mark reused. The
  thumb's own keyline stays solid; only the photograph inside an unchosen frame
  is held back (faded, never greyed).
- Sold out: a painted band struck across the plate.
- Current route: an ink underscore under the nav word.

## Motion

The hero prints itself on load: lettering lifts off the field in sequence,
then the portrait plate drops into place. It still runs once, only there,
written in CSS rather than driven from JavaScript, so reduced motion and a
failed script both land on the finished page rather than on an empty one.

Three things move continuously, all texture rather than a second authored
moment:

- **The chevron band** — nav, footer, and closing banner all read the one
  shared `chevron-band` utility — crawls sideways at a steady pace, reversed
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

The **Spin & Win badge** (`components/promo/SpinTrigger.tsx`) is pinned
bottom-right on every page: a yellow lozenge with a small three-plate wheel,
an ink keyline and the registration offset. On a first visit it gives one
short wiggle about three seconds in, and never again on that device. It slides
out of the way while the product page's order buttons or the footer are at the
foot of the screen, and the toast rides above it below `md`. The footer
carries a plain "Spin & Win" link to the same dialog, so it is still findable
after the badge is put away.

`prefers-reduced-motion: reduce` turns all of it off — the hero print-in, the
chevron crawl, the rail's creep-and-drag system, the customers' strip, and the
Spin & Win nudge — each gated behind the same media query in CSS or
JavaScript. The rail still scrolls by hand under reduced motion (trackpad,
touch, scrollbar), just without the auto-creep or the custom drag, and the
customers' strip becomes a plain row that scrolls by hand.

## Photography

Every photograph is shown as it is, in true colour, with no screen, tint, or
black-and-white treatment: a customer has to see a product's real colour
before ordering it, and the brand's own photographs carry the mood. Product
shots sit on white tin plates; the hero and diptych carry Finestra's own
photographs in their ink frames. Every homepage image resolves through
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

No customer counts, ratings, stock levels, delivery times, or press mentions
appear anywhere, invented or otherwise.
