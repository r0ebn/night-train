/**
 * Night Train — the social card (Canvas, 1080 × 1080).
 *
 * "The view from the window": the kit's one moment of pure scenery.
 * A window frame drawn in Svg, the moon over the hills, and the
 * Aurora Line itself curving through the bottom of the frame — the
 * route and the ticket code set underneath like a departure board's
 * last line.
 */
import { Canvas, Column, Heading, Row, Text, token } from "@hyper-elements/react";
import { leg, railway, ticket, train } from "./data";
import { palette, nightTrainTheme } from "./theme";
import { WindowView } from "./components";

export default function WindowCard() {
  return (
    <Canvas
      width={1080}
      height={1080}
      theme={nightTrainTheme}
      title={`The view from the window — Train ${train.number}, ${railway.name}`}
      lang="en"
      style={{
        backgroundColor: palette.charcoal,
        color: palette.cream,
        padding: [64, 72],
        gap: 30,
        justifyContent: "space-between",
      }}
    >
      <Column style={{ gap: 16, alignItems: "center", textAlign: "center" }}>
        <Text style={{ apply: ["eyebrow"], color: palette.red, fontSize: 14 }}>
          {railway.name} · Train {train.number} · {train.dateShort}
        </Text>
        <Heading level={1} style={{ fontSize: 76, lineHeight: 1.04, color: palette.cream }}>
          The view from the window
        </Heading>
        <Text
          style={{
            fontFamily: token("fonts.heading"),
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: 30,
            lineHeight: 1.3,
            color: palette.creamDim,
          }}
        >
          {leg.from} {leg.dep} — {leg.to} {leg.arr} — sleep your way north.
        </Text>
      </Column>
      <WindowView width={936} height={527} />
      <Column style={{ gap: 14, alignItems: "center", textAlign: "center" }}>
        <Row style={{ justifyContent: "center" }}>
          <Text style={{ apply: ["pill"], flex: "none", fontSize: 16 }}>{ticket.code}</Text>
        </Row>
        <Text style={{ fontSize: 18, color: palette.creamDim }}>
          {ticket.cabin} · {ticket.berth} · {railway.site}
        </Text>
      </Column>
    </Canvas>
  );
}
