# Design

Passport ink on security paper. The app stays a standard work tool; the travel-document world supplies type, colour, density and one signature: the entry stamp.

## Colour (tokens in `src/assets/css/main.css`)

| Token | Job |
|---|---|
| `shell` | Passport-cover green: header, grand total, ticket header |
| `background`, `panel` | Pale green security paper; the filter rail is one step deeper |
| `sale`, `sale-tint` | Violet ink: sold tickets, always |
| `refund`, `refund-tint` | Red ink: refunded tickets, always |
| `primary`, `net-tint` | Green: main action, selection, net columns |
| `ink-green`, `ink-blue`, `ink-teal`, `ink-plum` | Country stamps only |

Violet and red never decorate. If something is violet it was sold; if it is red it was refunded.

## Type

Public Sans for everything. Numbers use tabular figures and align to the end of the column. Page title 24px bold, body 14px, captions 12px.

## Components

- **StampMark**: one outline per country (Saudi Arabia is the hexagon). Small in table rows, large as a country filter, inked once on the ticket preview when a record is saved.
- **GuillocheArt**: line work behind the header, the country band and the route on a ticket. Never behind form fields or tables.
- **OptionPicker**: searchable dropdown. An array value picks many, a text value picks one.
- shadcn-vue supplies every other control.

## Layout

- 1280px and up: filter rail beside the report. Below that, filters open in a drawer.
- 900px and up: one table with Sale, Refund and Net groups. Below that, one card per destination.

## Motion

The stamp press on save (260ms) is the only authored moment. Everything respects reduced motion.
