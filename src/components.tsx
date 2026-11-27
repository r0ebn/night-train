/**
 * The timetable, laid out — this kit's shared vocabulary.
 *
 * Nothing here is a generic card. The shared blocks are railway
 * furniture: a split-flap `BoardRow` (one horizontal strip per
 * station), the `RouteDiagram` (the line drawn as stops on a rail),
 * the perforated `TicketStub`, and the `WindowView` (moon, hills and
 * the train itself, drawn in Svg). Wordmark and FooterStrip are
 * text-only, so they also work in the Email, where Svg cannot go.
 */
import {
  Circle,
  Column,
  Line,
  Path,
  Polygon,
  Rect,
  Row,
  Svg,
  Text,
  token,
} from "@hyper-elements/react";
import { leg, passenger, railway, ticket, timetable, train, type Station } from "./data";
import { palette } from "./theme";

/** The railway's wordmark: letterspaced serif name over a mono strapline. */
export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <Column style={{ gap: 3 }}>
      <Text
        style={{
          fontSize: 19,
          fontWeight: 700,
          letterSpacing: 3.2,
          lineHeight: 1,
          color: light ? palette.cream : palette.charcoal,
        }}
      >
        THE AURORA LINE
      </Text>
      <Text
        style={{
          fontFamily: token("fonts.mono"),
          fontSize: 10,
          letterSpacing: 1.8,
          lineHeight: 1,
          color: palette.red,
        }}
      >
        TRAIN {train.number} · {train.name.toUpperCase()}
      </Text>
    </Column>
  );
}

/**
 * One split-flap row of the departure board: departure time, station,
 * platform, status — a single horizontal strip, divided by hairlines.
 * `dark` rows sit on the charcoal board; light rows on paper.
 */
export function BoardRow({ station, dark = true, note = false }: { station: Station; dark?: boolean; note?: boolean }) {
  const main = dark ? palette.cream : palette.ink;
  const dim = dark ? palette.creamDim : palette.muted;
  return (
    <Row
      style={{
        gap: 16,
        alignItems: "center",
        padding: [11, 0],
        border: { bottom: `1px solid ${dark ? "#35301F" : palette.border}` },
      }}
    >
      <Text
        style={{
          fontFamily: token("fonts.mono"),
          fontSize: 17,
          fontWeight: 700,
          color: palette.red,
          width: 64,
          flex: "none",
          lineHeight: 1.3,
        }}
      >
        {station.dep ?? station.arr}
      </Text>
      <Column style={{ gap: 1, flex: 1 }}>
        <Text style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.3, color: main }}>{station.name}</Text>
        {note ? (
          <Text style={{ fontSize: 12.5, lineHeight: 1.45, color: dim }}>{station.note}</Text>
        ) : null}
      </Column>
      <Column style={{ gap: 1, width: 132, flex: "none" }}>
        <Text style={{ fontFamily: token("fonts.mono"), fontSize: 11.5, color: dim, lineHeight: 1.4 }}>
          {station.platform ?? "—"}
        </Text>
        <Text style={{ fontFamily: token("fonts.mono"), fontSize: 11.5, color: dim, lineHeight: 1.4 }}>
          {station.km} KM
        </Text>
      </Column>
      <Text
        style={{
          fontFamily: token("fonts.mono"),
          fontSize: 11.5,
          fontWeight: 700,
          letterSpacing: 1.2,
          color: station.board === "BOARDING" ? palette.red : dim,
          width: 84,
          flex: "none",
          textAlign: "right",
          lineHeight: 1.4,
        }}
      >
        {station.board}
      </Text>
    </Row>
  );
}

/** The whole board: a header strip, then one BoardRow per station. */
export function DepartureBoard({ notes = false }: { notes?: boolean }) {
  return (
    <Column style={{ apply: ["board"] }}>
      <Row
        style={{
          gap: 16,
          padding: [10, 0],
          border: { bottom: `2px solid ${palette.red}` },
        }}
      >
        <Text style={{ fontFamily: token("fonts.mono"), fontSize: 11, letterSpacing: 1.6, color: palette.creamDim, width: 64, flex: "none" }}>
          DEP
        </Text>
        <Text style={{ fontFamily: token("fonts.mono"), fontSize: 11, letterSpacing: 1.6, color: palette.creamDim, flex: 1 }}>
          STATION
        </Text>
        <Text style={{ fontFamily: token("fonts.mono"), fontSize: 11, letterSpacing: 1.6, color: palette.creamDim, width: 132, flex: "none" }}>
          PLATFORM · DIST
        </Text>
        <Text
          style={{
            fontFamily: token("fonts.mono"),
            fontSize: 11,
            letterSpacing: 1.6,
            color: palette.creamDim,
            width: 84,
            flex: "none",
            textAlign: "right",
          }}
        >
          STATUS
        </Text>
      </Row>
      {timetable.map((station) => (
        <BoardRow key={station.name} station={station} note={notes} />
      ))}
    </Column>
  );
}

/**
 * The line itself, drawn: a red rail running left to right, stations
 * as stops sized by importance, distances along the rail. Svg holds
 * shapes only, so the names sit in a Text row underneath, one column
 * per stop, aligned with the drawing.
 */
export function RouteDiagram({ width = 880, rail = palette.red }: { width?: number; rail?: string }) {
  const xs = [46, 252, 458, 664, 870];
  return (
    <Column style={{ gap: 8 }}>
      <Svg width={width} height={Math.round((64 * width) / 916)} viewBox="0 0 916 64" title="Route diagram: Kellhaven to Brindlewick, five stations on one line.">
        <Line x1={46} y1={32} x2={870} y2={32} style={{ stroke: rail, strokeWidth: 3 }} />
        {/* Sleepers (ties) under the rail */}
        {xs.flatMap((x) => [x - 24, x + 24]).map((x) => (
          <Line key={x} x1={x} y1={22} x2={x} y2={42} style={{ stroke: rail, strokeWidth: 2, opacity: 0.4 }} />
        ))}
        {xs.map((x, i) => (
          <Circle
            key={x}
            cx={x}
            cy={32}
            r={i === 0 || i === xs.length - 1 ? 12 : 8}
            style={{
              fill: i === 0 || i === xs.length - 1 ? rail : palette.cream,
              stroke: rail,
              strokeWidth: 3,
            }}
          />
        ))}
      </Svg>
      <Row style={{ gap: 8 }}>
        {timetable.map((station, i) => (
          <Column
            key={station.name}
            style={{
              gap: 2,
              alignItems: i === 0 ? "start" : i === timetable.length - 1 ? "end" : "center",
              textAlign: i === 0 ? "left" : i === timetable.length - 1 ? "right" : "center",
            }}
          >
            <Text style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.3 }}>{station.name}</Text>
            <Text style={{ fontFamily: token("fonts.mono"), fontSize: 11, color: palette.red }}>
              {station.dep ?? station.arr} · {station.km} KM
            </Text>
          </Column>
        ))}
      </Row>
    </Column>
  );
}

/**
 * The perforated ticket stub: one horizontal band — route and times
 * on the left, the code on the right, a dashed red tear-line between
 * them. Text-only, so the Email can use it too.
 */
export function TicketStub() {
  return (
    <Row style={{ apply: ["stub"], gap: 20, alignItems: "center" }}>
      <Column style={{ gap: 4, flex: 1 }}>
        <Text style={{ fontFamily: token("fonts.mono"), fontSize: 10.5, letterSpacing: 1.8, color: palette.creamDim }}>
          {train.dateShort.toUpperCase()} · TRAIN {train.number}
        </Text>
        <Text style={{ fontSize: 19, fontWeight: 700, lineHeight: 1.25, color: palette.cream }}>
          {leg.from} {leg.dep} — {leg.to} {leg.arr}
        </Text>
        <Text style={{ fontSize: 13, lineHeight: 1.45, color: palette.creamDim }}>
          {passenger.fullName} · {ticket.cabin} · {ticket.berth}
        </Text>
      </Column>
      <Column
        style={{
          gap: 4,
          alignItems: "end",
          padding: [0, 0, 0, 20],
          border: { left: `2px dashed ${palette.red}` },
        }}
      >
        <Text style={{ fontFamily: token("fonts.mono"), fontSize: 10.5, letterSpacing: 1.8, color: palette.creamDim }}>
          TICKET
        </Text>
        <Text
          style={{
            fontFamily: token("fonts.mono"),
            fontSize: 21,
            fontWeight: 700,
            letterSpacing: 2,
            lineHeight: 1.2,
            color: palette.cream,
          }}
        >
          {ticket.code}
        </Text>
      </Column>
    </Row>
  );
}

/** A small field of stars, deterministic — every render draws the same night. */
const STARS: Array<[number, number, number, number]> = [
  [60, 50, 2.2, 0.9], [150, 110, 1.4, 0.6], [240, 42, 1.8, 0.8], [330, 130, 1.2, 0.55],
  [420, 60, 2.2, 0.9], [505, 150, 1.4, 0.65], [600, 44, 1.8, 0.8], [690, 120, 1.2, 0.55],
  [770, 56, 2.4, 0.9], [860, 140, 1.5, 0.7], [920, 70, 1.8, 0.8], [110, 210, 1.2, 0.5],
  [300, 220, 1.5, 0.6], [560, 230, 1.2, 0.5], [830, 220, 1.4, 0.6], [40, 300, 1.2, 0.45],
  [470, 300, 1.2, 0.45], [900, 300, 1.2, 0.45],
];

/**
 * The view from the window: a full moon over layered hills, and the
 * train itself crossing the bottom of the frame — locomotive, lit
 * sleeper cars, a signal-red lamp — inside a drawn window frame.
 */
export function WindowView({
  width,
  height,
  hidden,
}: {
  width: number;
  height: number;
  hidden?: { mobile?: boolean; desktop?: boolean };
}) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 960 540"
      hidden={hidden}
      title="View from the train window: a full moon over hills, and the Aurora Line crossing below."
    >
      <Rect x={0} y={0} width={960} height={540} style={{ fill: palette.charcoal }} />
      {STARS.map(([x, y, r, opacity], i) => (
        <Circle key={i} cx={x} cy={y} r={r} style={{ fill: palette.cream, opacity }} />
      ))}
      <Circle cx={742} cy={118} r={78} style={{ fill: palette.cream, opacity: 0.1 }} />
      <Circle cx={742} cy={118} r={46} style={{ fill: palette.cream }} />
      <Circle cx={728} cy={109} r={7} style={{ fill: palette.creamSoft, opacity: 0.8 }} />
      <Circle cx={754} cy={134} r={5} style={{ fill: palette.creamSoft, opacity: 0.8 }} />
      <Path d="M0,330 Q200,268 430,318 T960,300 L960,540 L0,540 Z" style={{ fill: "#26221A" }} />
      <Path d="M0,408 Q260,352 520,398 T960,388 L960,540 L0,540 Z" style={{ fill: palette.charcoalDeep }} />
      <Polygon points="96,420 112,372 128,420" style={{ fill: palette.charcoalDeep }} />
      <Polygon points="150,428 164,388 178,428" style={{ fill: palette.charcoalDeep }} />
      <Polygon points="852,416 868,368 884,416" style={{ fill: palette.charcoalDeep }} />
      <Line x1={0} y1={486} x2={960} y2={486} style={{ stroke: palette.creamDim, strokeWidth: 2, opacity: 0.5 }} />
      <Rect x={96} y={428} width={150} height={46} style={{ fill: palette.charcoalDeep, stroke: palette.creamDim, strokeWidth: 1.5 }} />
      <Polygon points="96,428 150,404 246,404 246,428" style={{ fill: palette.charcoalDeep, stroke: palette.creamDim, strokeWidth: 1.5 }} />
      <Rect x={196} y={382} width={16} height={26} style={{ fill: palette.charcoalDeep }} />
      <Circle cx={112} cy={440} r={6} style={{ fill: palette.red }} />
      <Rect x={258} y={420} width={180} height={54} style={{ fill: palette.charcoalDeep, stroke: palette.creamDim, strokeWidth: 1.5 }} />
      <Rect x={450} y={420} width={180} height={54} style={{ fill: palette.charcoalDeep, stroke: palette.creamDim, strokeWidth: 1.5 }} />
      <Rect x={642} y={420} width={180} height={54} style={{ fill: palette.charcoalDeep, stroke: palette.creamDim, strokeWidth: 1.5 }} />
      {[276, 312, 348, 384, 468, 504, 540, 576, 660, 696, 732, 768].map((x) => (
        <Rect key={x} x={x} y={434} width={22} height={18} style={{ fill: palette.cream, opacity: 0.92 }} />
      ))}
      {[150, 215, 330, 522, 714].map((x) => (
        <Circle key={x} cx={x} cy={480} r={9} style={{ fill: palette.charcoalDeep, stroke: palette.creamDim, strokeWidth: 1.5 }} />
      ))}
      {/* The window frame the passenger is looking through */}
      <Rect x={0} y={0} width={960} height={26} style={{ fill: palette.charcoalDeep }} />
      <Rect x={0} y={514} width={960} height={26} style={{ fill: palette.charcoalDeep }} />
      <Rect x={0} y={0} width={26} height={540} style={{ fill: palette.charcoalDeep }} />
      <Rect x={934} y={0} width={26} height={540} style={{ fill: palette.charcoalDeep }} />
      <Rect x={467} y={0} width={26} height={540} style={{ fill: palette.charcoalDeep }} />
      <Line x1={26} y1={26} x2={934} y2={26} style={{ stroke: palette.cream, strokeWidth: 2, opacity: 0.35 }} />
      <Line x1={26} y1={514} x2={934} y2={514} style={{ stroke: palette.cream, strokeWidth: 2, opacity: 0.35 }} />
      <Line x1={26} y1={26} x2={26} y2={514} style={{ stroke: palette.cream, strokeWidth: 2, opacity: 0.35 }} />
      <Line x1={934} y1={26} x2={934} y2={514} style={{ stroke: palette.cream, strokeWidth: 2, opacity: 0.35 }} />
    </Svg>
  );
}

/** One horizontal strip about a carriage: name left, description right. */
export function CarriageRow({ name, body }: { name: string; body: string }) {
  return (
    <Row
      style={{
        gap: 24,
        alignItems: "start",
        padding: [16, 0],
        border: { bottom: `1px solid ${palette.border}` },
      }}
    >
      <Text style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.35, color: palette.red, width: 210, flex: "none" }}>
        {name}
      </Text>
      <Text style={{ fontSize: 15, lineHeight: 1.6, color: token("colors.muted") }}>{body}</Text>
    </Row>
  );
}

/** The railway's address line, set as a single strip for footers. */
export function FooterStrip({ light = false }: { light?: boolean }) {
  return (
    <Row style={{ gap: 16, alignItems: "center" }}>
      <Text style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.5, color: light ? palette.cream : palette.charcoal }}>
        {railway.name} · {railway.tagline}
      </Text>
      <Text style={{ fontSize: 13, lineHeight: 1.5, color: light ? palette.creamDim : token("colors.muted") }}>
        {railway.addressLines.join(", ")} · {railway.phone} · {railway.email}
      </Text>
    </Row>
  );
}
