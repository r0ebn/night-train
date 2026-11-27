/**
 * Night Train — the booking confirmation (Email, 600px).
 *
 * Read it like a journey along the line: a charcoal departure strip,
 * the leg itself set as one horizontal banner (out of Kellhaven at
 * 21:40, into Brindlewick at 07:15, 588 km between them), the fare
 * table, the perforated stub, and then the night station by station —
 * the same board rows the journey page shows, in ink on paper. No Svg
 * here: email clients cannot draw it, so the email works in type,
 * rules and the red of the line.
 */
import {
  Button,
  Column,
  Divider,
  Email,
  Heading,
  Link,
  Row,
  Section,
  Span,
  Table,
  TableCell,
  TableRow,
  Text,
  token,
} from "@hyper-elements/react";
import {
  leg,
  passenger,
  priceLines,
  railway,
  ticket,
  totalCents,
  train,
  travelNote,
  usd,
} from "./data";
import { palette, nightTrainTheme, webFonts } from "./theme";
import { BoardRow, FooterStrip, TicketStub, Wordmark } from "./components";
import { timetable } from "./data";

export default function BookingEmail() {
  return (
    <Email
      width={600}
      theme={nightTrainTheme}
      title={`Your berth is booked — ${railway.name}, ${train.dateShort}`}
      previewText={`${passenger.firstName}, ${leg.from} ${leg.dep} → ${leg.to} ${leg.arr} on ${train.dateShort}. Ticket ${ticket.code}.`}
      lang="en"
      fonts={webFonts}
      style={{ gap: 0 }}
    >
      {/* Departure strip: wordmark and the confirmation, one band. */}
      <Section
        tokens={{ colors: { background: palette.charcoal, foreground: palette.cream } }}
        style={{ backgroundColor: palette.charcoal, padding: [32, 40, 36], gap: 28, mobile: { padding: [26, 24, 30] } }}
      >
        <Row style={{ alignItems: "center" }}>
          <Wordmark light />
          <Text style={{ apply: ["eyebrow"], color: palette.red, textAlign: "right", mobile: { textAlign: "left" } }}>
            Booking confirmed
          </Text>
        </Row>
        <Column style={{ gap: 12 }}>
          <Heading level={1} style={{ color: palette.cream }}>
            Your berth is booked, {passenger.firstName}.
          </Heading>
          <Text style={{ fontSize: 17, lineHeight: 1.6, color: palette.creamDim }}>
            {ticket.cabin}, {ticket.berth.toLowerCase()}, on the {train.name} — {train.dateLabel}. Board at{" "}
            {leg.from} from 21:05; the train leaves at {leg.dep} and rolls into {leg.to} at {leg.arr} the next
            morning.
          </Text>
        </Column>
      </Section>

      <Section style={{ padding: [30, 40], gap: 24, mobile: { padding: [24, 24] } }}>
        {/* The leg, as one horizontal banner: out — line — in. */}
        <Row style={{ gap: 14, alignItems: "center" }}>
          <Column style={{ gap: 2 }}>
            <Text style={{ apply: ["metaLabel"] }}>Departs</Text>
            <Text style={{ fontFamily: token("fonts.mono"), fontSize: 24, fontWeight: 700, lineHeight: 1.2 }}>{leg.dep}</Text>
            <Text style={{ fontSize: 14, fontWeight: 600 }}>{leg.from}</Text>
          </Column>
          <Column style={{ gap: 2, alignItems: "center", flex: 1 }}>
            <Text style={{ fontFamily: token("fonts.mono"), fontSize: 11, color: palette.red }}>{leg.km} KM · OVERNIGHT</Text>
            <Text style={{ fontSize: 18, color: palette.red, lineHeight: 1 }}>—————— →</Text>
          </Column>
          <Column style={{ gap: 2, alignItems: "end", textAlign: "right" }}>
            <Text style={{ apply: ["metaLabel"] }}>Arrives</Text>
            <Text style={{ fontFamily: token("fonts.mono"), fontSize: 24, fontWeight: 700, lineHeight: 1.2 }}>{leg.arr}</Text>
            <Text style={{ fontSize: 14, fontWeight: 600 }}>{leg.to}</Text>
          </Column>
        </Row>

        <Divider />

        {/* The fare. */}
        <Table style={{ cellPadding: [7, 0], rowBorder: { width: 1, style: "solid", color: token("colors.border") } }}>
          <TableRow header>
            <TableCell>What you paid for</TableCell>
            <TableCell style={{ textAlign: "right" }}>Price</TableCell>
          </TableRow>
          {priceLines.map((line) => (
            <TableRow key={line.label}>
              <TableCell>
                {line.label}
                <Span style={{ color: token("colors.muted") }}> · {line.detail}</Span>
              </TableCell>
              <TableCell style={{ textAlign: "right", fontWeight: 600 }}>{usd(line.amountCents)}</TableCell>
            </TableRow>
          ))}
          <TableRow footer>
            <TableCell style={{ fontWeight: 700 }}>Total · paid in full</TableCell>
            <TableCell style={{ textAlign: "right", fontWeight: 700 }}>{usd(totalCents)}</TableCell>
          </TableRow>
        </Table>

        <TicketStub />

        <Button href={ticket.manageHref} style={{ alignSelf: "center" }}>
          Manage your booking
        </Button>

        {/* The night, station by station — the board, in ink. */}
        <Column style={{ gap: 4 }}>
          <Text style={{ apply: ["eyebrow"], color: palette.red }}>Your night, station by station</Text>
          <Column>
            {timetable.map((station) => (
              <BoardRow key={station.name} station={station} dark={false} note />
            ))}
          </Column>
        </Column>

        <Text style={{ fontSize: 15, lineHeight: 1.6 }}>{travelNote}</Text>

        <Text style={{ fontSize: 15, lineHeight: 1.6 }}>
          Questions before departure? Reply to this email or call{" "}
          <Link href={railway.phoneHref}>{railway.phone}</Link>.
        </Text>

        <Divider />

        <Column style={{ gap: 10 }}>
          <FooterStrip />
          <Text style={{ fontSize: 12, lineHeight: 1.6, color: token("colors.muted") }}>
            You are receiving this because you booked a berth on Train {train.number} of {railway.name}. Manage your
            ticket any time at{" "}
            <Link href={ticket.manageHref} style={{ color: token("colors.muted") }}>
              {railway.site}/tickets
            </Link>
            .
          </Text>
        </Column>
      </Section>
    </Email>
  );
}
