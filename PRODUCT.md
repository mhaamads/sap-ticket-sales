# Product

<!-- impeccable:product-schema 1 -->

Facts marked (inferred) come from the written brief and one screenshot of the current report, not from an interview.

## Platform

web

## Stack
Vue 3, shadcn-vue, Tailwind v4, hosted on GitHub Pages (user's choice).

## Users
Travel agency back-office and sales managers in the Gulf who review tickets sold by destination (inferred). Reviewers of this build are deciding what the real system should look like.

## Product Purpose
Record how many flight tickets and travel packages were sold and refunded per city, then report them with optional prices. Success: a reviewer can add sales and find them in the report with every filter working.

## Positioning
One line per city reads sold and refunded together.

## Operating Context
Replaces a dense legacy "Ticket Sold - Destination Wise Report" screen. Used at a desk during office hours, and on a phone for a quick check (inferred).

## Capabilities and Constraints
- One page: the report with filters. Sales are added in a popup, not ticket by ticket.
- An entry holds: a date range (the days the numbers cover, since sales are added in bulk), country (Saudi Arabia by default), city (searchable, follows the country), flight tickets sold and refunded, travel packages sold and refunded, sales and refunds in USD.
- Adding a city whose dates overlap an entry it already has asks first: replace the old entry, keep both, or cancel.
- A city row expands to its entries. Double-click an entry, or use its edit button, to change it in the same popup.
- Filters: date range (an entry shows, in full, when any of its days fall inside it; all dates by default), country (Saudi Arabia must be present) and city (the ones entered so far).
- Report columns: city, the six numbers above, and net sales, with a total. Prices can be hidden.
- Design review only: no backend and no login. Data lives in the browser's localStorage. It starts empty; there is no sample data.
- Total passengers is the last row of the table: tickets plus packages sold, minus the refunded ones.
- The sidebar shows the sections of the future system. Only the Sales Report is designed; the rest open a placeholder.
- Currency: USD only.

## Evidence on Hand
One screenshot of the legacy report. No real clients, staff names or amounts may be shown.

## Product Principles
- Net is the answer; sale and refund explain it.
- Every filter in effect is visible and removable.

## Accessibility & Inclusion
Keyboard operable, WCAG AA contrast (inferred).
