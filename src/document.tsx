/**
 * Night Train — the fold-out itinerary (Document, A4 portrait, 1 page).
 *
 * Printed and folded into the ticket wallet. It opens with the hero:
 * the route drawn as one rail across the page, Kellhaven to
 * Brindlewick. Under it the night unfolds station by station in the
 * order the train meets them, and the perforated stub at the foot is
 * the part the conductor tears off.
 */
import {
  Column,
  Divider,
  Document,
  Heading,
  PageFooter,
  PageNumber,
  Row,
  Text,
  token,
} from "@hyper-elements/react";
import { finePrint, leg, passenger, railway, ticket, timetable, totalCents, train, usd } from "./data";
import { palette, nightTrainTheme, webFonts } from "./theme";
import { BoardRow, RouteDiagram, TicketStub, Wordmark } from "./components";

export default function FoldOutItinerary() {
  return (
    <Document
      size="A4"
      orientation="portrait"
      margin={[36, 44, 30, 44]}
      theme={nightTrainTheme}
      title={`Itinerary ${ticket.code} — Train ${train.number}, ${railway.name}`}
      lang="en"
      fonts={webFonts}
      style={{ fontSize: 12.5, lineHeight: 1.5, gap: 14 }}
    >
      {/* Masthead strip: the line, the document, the passenger. */}
      <Row style={{ alignItems: "center", justifyContent: "space-between", gap: 24 }}>
        <Wordmark />
        <Column style={{ gap: 2, alignItems: "end" }}>
          <Text style={{ apply: ["eyebrow"], color: palette.red }}>Fold-out itinerary</Text>
          <Heading level={1} style={{ fontSize: 25, lineHeight: 1.1 }}>
            {passenger.fullName}
          </Heading>
          <Text style={{ fontSize: 12, color: token("colors.muted") }}>
            {train.dateLabel} · {ticket.cabin} · {ticket.berth}
          </Text>
        </Column>
      </Row>

      <Divider />

      {/* The hero: the whole route, drawn as one rail. */}
      <Column style={{ gap: 6 }}>
        <Text style={{ apply: ["metaLabel"] }}>The route — {leg.km} km overnight</Text>
        <RouteDiagram width={500} />
      </Column>

      {/* The night, in the order the train meets it. */}
      <Column style={{ gap: 2 }}>
        <Text style={{ apply: ["metaLabel"] }}>Station by station</Text>
        <Column>
          {timetable.map((station) => (
            <BoardRow key={station.name} station={station} dark={false} note />
          ))}
        </Column>
      </Column>

      {/* Fare and boarding, one strip. */}
      <Row
        style={{
          gap: 20,
          alignItems: "center",
          padding: [10, 0],
          border: { top: `1px solid ${palette.border}`, bottom: `1px solid ${palette.border}` },
        }}
      >
        <Column style={{ gap: 2 }}>
          <Text style={{ apply: ["metaLabel"] }}>Fare paid</Text>
          <Text style={{ fontFamily: token("fonts.mono"), fontSize: 17, fontWeight: 700 }}>{usd(totalCents)}</Text>
        </Column>
        <Text style={{ fontSize: 12, lineHeight: 1.5, color: token("colors.muted") }}>
          {train.boarding} at Kellhaven Central, Platform 3. Berths are made up from 22:00; supper is served in
          the dining car at 22:30.
        </Text>
      </Row>

      {/* The stub the conductor tears off. */}
      <TicketStub />

      {/* Fine print. */}
      <Column style={{ gap: 3 }}>
        {finePrint.map((line) => (
          <Text key={line} style={{ fontSize: 9.5, lineHeight: 1.45, color: token("colors.muted") }}>
            {line}
          </Text>
        ))}
      </Column>

      <PageFooter style={{ padding: [8, 0, 0], border: { top: `1px solid ${palette.border}` } }}>
        <Row style={{ gap: 16 }}>
          <Text style={{ fontSize: 9.5, color: token("colors.muted") }}>
            {railway.name} · {railway.addressLines.join(", ")} · {railway.phone} · {railway.email}
          </Text>
          <Text style={{ width: 110, textAlign: "right", fontSize: 9.5, color: token("colors.muted") }}>
            Page <PageNumber /> of <PageNumber total />
          </Text>
        </Row>
      </PageFooter>
    </Document>
  );
}
