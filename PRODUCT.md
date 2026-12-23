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
Record airline ticket sales and refunds, then report them by destination: sale, refund and net, in tickets, passengers and amount. Success: a reviewer can add a sale and find it in the report with every filter working.

## Positioning
One destination line reads sale, refund and net together, and opens down to the tickets behind it.

## Operating Context
Replaces a dense legacy "Ticket Sold - Destination Wise Report" screen. Used at a desk during office hours, and on a phone for a quick check (inferred).

## Capabilities and Constraints
- Two pages: add data, and the report with filters.
- Filters from the legacy screen: date type and range, cost centre, department, airline, staff, client, supplier, source, destination, source country, destination country (Saudi Arabia must be present), region, customer category, based on, currency, and Sale / Refund / Issued / Refund Captured.
- Legacy columns: destination, then tickets, pax and amount under Sale, Refund and Net, with a grand total.
- Design review only: no backend and no login. Data lives in the browser's localStorage. All sample data is simulated.
- Default currency BHD, three decimals.

## Evidence on Hand
One screenshot of the legacy report. No real clients, staff names or amounts may be shown.

## Product Principles
- Net is the answer; sale and refund explain it.
- Every filter in effect is visible and removable.
- Every number can be opened to the records behind it.

## Accessibility & Inclusion
Keyboard operable, WCAG AA contrast (inferred).
