# Night Train — a timetable you can ride

One train, one night, five stations. Train 47 of the fictional Aurora
Line leaves Kellhaven at 21:40 and rolls into Brindlewick at 07:15,
588 km later — and everything in this kit is read off that single
working timetable: the departure board a passenger checks, the
confirmation that lands in their inbox, the itinerary folded into
their ticket wallet, and the view from their window at 2 a.m.

The timetable is not decoration. It lives once, in `src/data.ts`, as
stations with arrival and departure times, distances and platforms —
and each output below is that table, laid out the way its medium
wants it. Horizontal, mostly: boards, rails, stubs and strips, in
near-black charcoal `#141414`, signal red `#C8432B` and warm cream
`#F3EAD8`, set in Fraunces, Inter and Space Mono.

![The view from the window](docs/window-card.svg)

## What you get

### The departure board (Page, 960px)

![Journey page](docs/screenshots/page.png)

The page opens as the station board itself: a charcoal split-flap
board with one row per station — departure time, station, platform,
distance, status. Below it, the line drawn as a single rail with the
stations as stops, the carriages as full-width strips (your cabin,
the dining car, the observation lounge), a drawn view from the
window, and the ticket stub at the foot of the page.

### The booking confirmation (Email, 600px)

![Booking confirmation email](docs/screenshots/email.png)

Mara Lindqvist's inbox copy. The leg is set as one horizontal banner
— out of Kellhaven 21:40, into Brindlewick 07:15, 588 km between —
followed by the fare table ($148.00, paid in full), the perforated
ticket stub with code `NT-2027-0314`, and the night retold station by
station in the same board rows the page uses, in ink on paper. The
build also writes its plain-text twin (`out/email.txt`) and previews
showing it as classic Outlook, Gmail and Apple Mail render it
(`out/clients/`).

### The fold-out itinerary (Document, A4 portrait, exactly 1 page)

![Fold-out itinerary](docs/screenshots/document.png)

Meant to be printed and folded into the ticket wallet. Its hero is
the route drawn as one rail across the page; under it the night
unfolds in the order the train meets each station, then the fare
strip and the stub the conductor tears off. The PDF is
`out/itinerary.pdf` — one page, A4.

### The view from the window (Canvas, 1080 × 1080)

![View from the window card](docs/screenshots/canvas.png)

The kit's one moment of pure scenery: a window frame, a full moon
over layered hills, and the Aurora Line itself — locomotive, lit
sleeper cars, one signal-red lamp — curving through the bottom of
the frame. Rendered to PNG and SVG by `renderImage()`.

## How Hyper Elements was used

- **A timetable, not a content dump.** `src/data.ts` holds one
  `timetable` array — each station with `arr`, `dep`, `km`,
  `platform` and a board status — plus the passenger, the ticket and
  the fare lines. The bought leg (first station → last) is derived
  from the table, not restated, so the email's banner, the stub and
  the itinerary can never disagree about times.
- **Railway furniture as components.** `src/components.tsx` is built
  from the objects a railway actually has: `DepartureBoard` and
  `BoardRow` (split-flap strips with hairline rules), `RouteDiagram`
  (the line as an Svg rail — red line, sleepers, stops sized by
  importance, names and distances in a text row beneath, since Svg
  holds shapes only), the perforated `TicketStub` (route and code
  divided by a dashed red tear-line), `CarriageRow`, and
  `WindowView`. The board rows are shared verbatim between the Page
  (cream on charcoal) and the Email and Document (ink on paper) via a
  `dark` switch — same rows, two liveries.
- **One theme, worn four ways.** `src/theme.ts` is a single
  `defineTheme()`: charcoal, signal red and cream as tokens, Fraunces
  for display, Inter for body, Space Mono wherever the railway prints
  numbers. Named styles do the railway's jobs — `board`, `stub`,
  `eyebrow`, `metaLabel`, `pill` — and a `formats.email` override
  tightens the headings for the inbox.
- **Every visual drawn, none fetched.** The route rail, the window
  view, the moon, the hills and the train are all inline `Svg` shapes
  coloured from the same `palette` the theme uses. There are no image
  assets in the project at all. The Email, which cannot use Svg,
  makes its picture out of type, rules and the red banner instead.
- **The writers, and the gate.** `render()` produces the email HTML
  and plain text, the page HTML and the itinerary's print HTML;
  `renderPdf()` the one-page A4 PDF; `renderImage()` the window card
  as PNG and SVG. Fonts reach the PDF and image engines as local WOFF
  files from the `@fontsource` packages (`src/fonts.ts`), so nothing
  is fetched at build time. `scripts/build.tsx` runs `validate()` on
  all four templates before rendering anything and fails on any
  error; the email is additionally validated with the
  `@hyper-elements/email-clients` plugin, and `renderInEmailClients()`
  writes the per-client previews. Current state: **0 errors,
  0 warnings** everywhere (the plugin's info-level notes — Outlook's
  square corners, clients that skip web fonts — are graceful
  degradations, not defects).

## Run it

```bash
npm install
npm run build        # validate + render everything into out/
npm run screenshots  # Playwright captures into docs/screenshots/
npm run typecheck    # tsc --noEmit
```

Requires Node 20+. Outputs land in `out/`:

| File | What it is |
| --- | --- |
| `out/email.html`, `out/email.txt` | Booking confirmation + plain-text twin |
| `out/page.html` | The departure-board journey page |
| `out/itinerary.html`, `out/itinerary.pdf` | Fold-out itinerary, print HTML + PDF (1 page, A4) |
| `out/window-card.png`, `out/window-card.svg` | The view from the window, 1080 × 1080 |
| `out/clients/*.html` | The email as Outlook, Gmail and Apple Mail draw it |

## Make it yours

Retimetable the railway in `src/data.ts` — add a station, move a
departure, change a platform — and rebuild: the board reorders
itself, the route diagram gains a stop, the email's leg banner and
the stub follow. Recolor the line by editing `palette` in
`src/theme.ts`; the drawn rail and window view use the same palette,
so they follow too.

## Project structure

```
src/
  data.ts        the timetable: stations, times, distances, platforms,
                 plus passenger, ticket and fares (edit this)
  theme.ts       defineTheme(): charcoal / signal red / cream, Fraunces,
                 Inter, Space Mono, the board and stub styles
  fonts.ts       local WOFF font files for the PDF and image engines
  components.tsx the railway furniture: DepartureBoard, BoardRow,
                 RouteDiagram, TicketStub, CarriageRow, WindowView
  email.tsx      booking confirmation (Email, 600px)
  page.tsx       the departure board (Page, 960px)
  document.tsx   fold-out itinerary (Document, A4 portrait)
  canvas.tsx     the view from the window (Canvas, 1080 x 1080)
scripts/
  build.tsx      validate gate + all renders + email-client previews
  screenshot.ts  Playwright captures for visual checks
docs/screenshots/ captures of the rendered outputs
docs/window-card.svg  the window card as SVG, for this README
out/             build outputs (gitignored)
```

## Fonts

Fraunces (display serif), Inter (body) and Space Mono (times, codes
and board labels), all under the SIL Open Font License. No font files
are committed: the families come from the `@fontsource` npm packages,
and `src/fonts.ts` hands their WOFF files to the PDF and image
engines. The HTML outputs load the same families as web fonts (listed
in `webFonts` in `src/theme.ts`).

## Notes

- **All data is fictional.** The Aurora Line, Kellhaven, Brindlewick
  and every other station, Mara Lindqvist, the fare and the ticket
  code are invented sample data; no real railway, journey or person
  stands behind them. The `.example` domain is reserved for exactly
  this.
- The timetable is plausible, not operational: five stations, one
  night, and a 588 km line that exists only here.

## License

MIT — see [LICENSE](LICENSE). Fonts are under the SIL Open Font License.
