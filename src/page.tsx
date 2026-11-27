/**
 * Night Train — the journey page (Page, 960px).
 *
 * The page IS the station departure board. A charcoal board fills the
 * top of the page — train, date, and one split-flap row per station —
 * and everything after it runs horizontally too: the route drawn as a
 * single rail, the carriages as full-width strips, and the ticket as
 * a perforated stub at the foot of the page.
 */
import {
  Button,
  Column,
  Divider,
  Heading,
  Page,
  Row,
  Section,
  Text,
  token,
} from "@hyper-elements/react";
import { carriages, leg, railway, ticket, train, travelNote } from "./data";
import { palette, nightTrainTheme, webFonts } from "./theme";
import {
  CarriageRow,
  DepartureBoard,
  FooterStrip,
  RouteDiagram,
  TicketStub,
  WindowView,
  Wordmark,
} from "./components";

export default function JourneyPage() {
  return (
    <Page
      width={960}
      theme={nightTrainTheme}
      title={`Train ${train.number} — ${leg.from} to ${leg.to} · ${railway.name}`}
      description={`The Aurora Line overnight sleeper: ${leg.from} ${leg.dep} to ${leg.to} ${leg.arr}, ${train.dateLabel}. The departure board, the route and your berth.`}
      lang="en"
      fonts={webFonts}
      style={{ gap: 0 }}
    >
      {/* The board: wordmark strip, the journey in display type, then the board itself. */}
      <Section
        tokens={{ colors: { background: palette.charcoal, foreground: palette.cream } }}
        style={{ backgroundColor: palette.charcoal, padding: [36, 40, 44], gap: 26, mobile: { padding: [28, 24, 32] } }}
      >
        <Row style={{ alignItems: "center" }}>
          <Wordmark light />
          <Text style={{ apply: ["eyebrow"], color: palette.red, textAlign: "right", mobile: { textAlign: "left" } }}>
            Departures
          </Text>
        </Row>
        <Column style={{ gap: 12 }}>
          <Heading level={1} style={{ fontSize: 52, color: palette.cream, mobile: { fontSize: 36 } }}>
            {leg.from} → {leg.to}
          </Heading>
          <Text style={{ fontSize: 20, lineHeight: 1.5, color: palette.creamDim, mobile: { fontSize: 17 } }}>
            {train.dateLabel} · departs {leg.dep}, arrives {leg.arr} · {leg.km} km through the night.
          </Text>
        </Column>
        <DepartureBoard />
        <Row style={{ gap: 16 }}>
          <Button href={ticket.manageHref} variant="cream" style={{ flex: "none" }}>
            Your ticket — {ticket.code}
          </Button>
          <Button href={`https://${railway.site}`} variant="light" style={{ flex: "none" }}>
            {railway.site}
          </Button>
        </Row>
      </Section>

      {/* The line, drawn end to end. */}
      <Section style={{ padding: [40, 40, 8], mobile: { padding: [30, 24, 4] } }}>
        <Column style={{ gap: 14 }}>
          <Text style={{ apply: ["eyebrow"], color: palette.red }}>The line</Text>
          <Heading level={2}>Five stations, one rail, all night</Heading>
          <RouteDiagram width={880} />
          <Text style={{ fontSize: 15, lineHeight: 1.65, color: token("colors.muted") }}>
            The Aurora Line climbs out of Kellhaven after dark, threads Duskhollow and Thornmere in the small
            hours, slows for Velden Crossing without stopping, and runs down into Brindlewick as the sky lightens.
          </Text>
        </Column>
      </Section>

      {/* The carriages, as horizontal strips. */}
      <Section style={{ padding: [24, 40, 8], mobile: { padding: [18, 24, 4] } }}>
        <Column style={{ gap: 6 }}>
          <Text style={{ apply: ["eyebrow"], color: palette.red }}>Along the train</Text>
          {carriages.map((car) => (
            <CarriageRow key={car.name} name={car.name} body={car.body} />
          ))}
        </Column>
      </Section>

      {/* The window, the note, the stub. */}
      <Section style={{ padding: [28, 40, 48], gap: 24, mobile: { padding: [22, 24, 36] } }}>
        <Column style={{ gap: 12 }}>
          <Text style={{ apply: ["eyebrow"], color: palette.red }}>From berth 12</Text>
          <WindowView width={880} height={495} hidden={{ mobile: true }} />
          <WindowView width={327} height={184} hidden={{ desktop: true }} />
          <Text style={{ fontSize: 14, lineHeight: 1.6, color: token("colors.muted") }}>
            The view somewhere past Thornmere: moon up, hills going by, and the front of your own train curving
            into the next valley.
          </Text>
        </Column>

        <Text style={{ fontSize: 15, lineHeight: 1.65 }}>{travelNote}</Text>

        <TicketStub />

        <Divider />

        <FooterStrip />
      </Section>
    </Page>
  );
}
