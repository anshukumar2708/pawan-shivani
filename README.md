# Pranjal & Shriya â€” Wedding Invitation

A premium one-page Indian wedding invitation built with **Next.js 16**, **React 19**, **TypeScript** and **Tailwind CSS v4**.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
```

## Editing the wedding content

**Everything on the page comes from one file: [`src/data/wedding.ts`](src/data/wedding.ts).**
No component hardcodes a name, date, venue or photo â€” change the data and the whole
site updates. The shape of that data is documented in [`src/types/wedding.ts`](src/types/wedding.ts).

What lives there:

| Key | What it controls |
| --- | --- |
| `groom`, `bride` | Names, parents, bios, portraits, showcase galleries |
| `groomFamily`, `brideFamily` | Parents plus siblings/relatives grids and the family tree |
| `events` | Haldi, Mehendi, Barat, Reception â€” dates, times, venues, themes |
| `story` | The "Our Story" timeline |
| `gallery` | The masonry photo gallery and lightbox |
| `venue` | Venue card and the Google Maps link |
| `rsvp` | Form options, guest cap, deadline, and the API endpoint |
| `nav` | Floating navigation items |
| `music` | Background track path and title |
| `contact` | Footer phone/email entries |

### The photographs

The couple's real photographs live in `public/images/`, one folder per section
(`banner/`, `couple/groom/`, `couple/bride/`, `ceremonies/`), and are referenced
from [`src/data/wedding.ts`](src/data/wedding.ts) through a `photo()` helper. See
[`public/images/README.md`](public/images/README.md) for what each folder feeds.
Photos for the hidden sections were removed and can be restored from git history.

`portrait(n)` serves [pravatar.cc](https://i.pravatar.cc) headshots for the
bride's relatives. Remote hosts must be allow-listed in
[`next.config.ts`](next.config.ts) under `images.remotePatterns`; local
`/public` paths need no configuration.

#### Focus points

The layout crops photos into a full-screen banner, 3:4 and 4:5 collage frames
and 16:10 event cards. Every image slot therefore takes an optional `focus` â€” a
CSS `object-position` â€” that decides which slice of the frame survives the crop:

```ts
{
  src: photo("couple/groom/boat-lake.jpg"),
  alt: "Pranjal and Shriya standing together in a blue boat on a hill-lined lake",
  caption: "On The Lake",
  focus: "71% 50%",   // shift right: that is where the couple stands
}
```

Lower percentages keep more of the top of the photo. Omitting `focus` falls
back to a plain centre crop, which is right for photos that already match the
slot's shape. If a crop ever looks off, this one value is the only thing to
tune.

**If a photo fails to load**, [`WeddingImage`](src/components/ui/WeddingImage.tsx)
swaps in `public/images/placeholder.svg` â€” a local marigold card reading
"Photograph coming soon". The layout and alt text stay intact, so a missing file
can never leave a blank hole in the invitation. While a photo is still decoding,
the same component holds its frame with a blurred cream-to-blush wash, so
pictures fade up out of the page's palette instead of popping in.

### Background music

The floating player points at `music.src` (`/music/wedding-theme.mp3` by default).
That file is **not** included â€” add your own at `public/music/wedding-theme.mp3`.
Until then the player detects the missing file and shows a disabled "No music" state.
Playback never starts automatically; the guest presses play.

### Connecting the RSVP form

The form is fully validated and has loading, success and error states, but no backend.
Point `rsvp.endpoint` at an API route and it will `POST` the form values as JSON:

```ts
rsvp: { endpoint: "/api/rsvp", ... }
```

With `endpoint: null` it simulates a submission locally.

### Google Maps directions

Set `venue.mapsUrl` to the real place link. The current value is a search URL for the
dummy venue.

## Project structure

```
src/
  app/
    layout.tsx           fonts, metadata, viewport
    page.tsx             composes every section in order
    globals.css          design tokens, utilities, keyframes, reduced-motion
  components/
    wedding/             Navbar, HeroSection, Countdown, CoupleSection,
                         WeddingEvents, WeddingTimeline, StorySection,
                         FamilySection, FamilyMemberCard, FamilyTree,
                         CoupleShowcase, GallerySection, VenueSection,
                         RSVPSection, AddToCalendar, InvitationSection,
                         FinalInvitation, MusicPlayer, Footer
    decorations/         FloralDivider, FlowerCorner, FloatingPetals, Varmala,
                         MarigoldBorder, HangingFlowers, Mandala
    ui/                  Reveal, SectionHeading, ScrollLink
  hooks/                 useCountdown, useMediaQuery
  lib/                   calendar.ts (Google Calendar URLs + .ics generation)
  types/                 wedding.ts
  data/                  wedding.ts  â† edit this
```

## Design system

Colours, fonts, shadows and animations are declared as Tailwind v4 theme tokens in
`src/app/globals.css` under `@theme`, so they are available as ordinary utilities
(`bg-maroon-700`, `text-gold-300`, `font-script`, â€¦).

Palette: deep maroon, royal red, rose pink, peach, marigold orange, gold, cream and
green accents. Fonts: Cormorant Garamond (headings), Marcellus (labels), Great Vibes
(script), Mukta (body).

Reusable composite classes: `.btn-royal`, `.btn-outline-gold`, `.glass-card`,
`.glass-card-dark`, `.gold-frame`, `.gold-text`, `.festive-text`, `.eyebrow`,
`.pattern-mandala`, `.pattern-diamond`.

## Notes on behaviour

- **Motion** â€” every animation is CSS-driven and disabled under
  `prefers-reduced-motion: reduce`; `FloatingPetals` renders nothing at all in that case.
- **Countdown** â€” backed by `useSyncExternalStore`, renders `--` placeholders during SSR
  to avoid hydration mismatch, and shows a wedding-day message instead of negative values.
- **Gallery lightbox** â€” arrow keys, Escape, touch swipe, focus trap, and focus returned
  to the thumbnail that opened it.
- **Decorations** â€” all decorative SVG is `aria-hidden` and `pointer-events-none`, and
  every section is `overflow-hidden` so ornaments never cause horizontal scrolling.
