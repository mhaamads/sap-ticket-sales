# Design

Follows the Moonline CRM (`portal-iq-vue`). When unsure, copy what the CRM does; do not invent decoration.

- **Colour:** the CRM's own values, as shadcn variables in `src/assets/css/main.css`. Navy sidebar, orange accent, near-black or white cards. Dark is the default; a printout is always light.
- **Type:** Poppins. Page title 20px medium, controls 14px, tables and badges 12px.
- **Shell:** collapsible sidebar (icons only under 1280px), with Add sales at the bottom; top bar with theme and data settings. Phones get a navy bar with a menu.
- **Report:** always one row per city. Search, Filtering and Sorting sit above the table, applied filters under them, page buttons below only when there are more than 10 rows. The table has one header row. Hide prices sits in the page heading and masks the values in the three USD columns; the columns stay. Under 1024px the table becomes cards.
- **Forms:** one popup, two fields per line, Cancel and Save at the end. Saving offers Undo.
