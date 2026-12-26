# Gazette page plan

This is an internal plan. Do not show it on the site.

Current state (26 December 2026):
- `/result-gazettes/` is the only gazette page. `/gazettes/` must stay 404.
- No gazette PDF is uploaded yet. The hub links to official board portals only.
- Board list and slugs come from `src/data/past-papers/boards.ts` (30 boards, 8 regions).

## Rule

One page per board, not one page per item. Each board page holds every class (9–12), every year and every session in a table. A new year is added to the same page. No stub pages: a board page goes live only when at least one verified gazette PDF or one verified official gazette link is ready for that board.

## Planned URL shape

- Hub: `/result-gazettes/` (live now)
- Board page: `/result-gazettes/<region>/<board>/` (example: `/result-gazettes/punjab/lahore/`)
- No class, year or PDF routes. Classes, years and sessions are rows or sections on the board page.

## Board page outline (build later)

1. H1: `<Board> Result Gazettes 2024–2026 – Class 9–12 PDF`
2. Short intro with the board name, classes and years.
3. Gazette table: class | year | session | gazette PDF link or official notice link | status.
4. "Not uploaded yet" state for any class, year or session without a checked source.
5. How to check result by roll number on this board (official portal link only).
6. Links to the board past-papers hub and the gazette hub.
7. Breadcrumbs: Home > Result Gazettes > Board.
8. FAQ with real answers only.
9. AuthorBox and updated date.

## Build order (only after verification)

1. Punjab boards with the highest Search Console impressions: Lahore, Multan, Rawalpindi, Sargodha, Faisalabad, Gujranwala, Sahiwal, Bahawalpur, D.G. Khan.
2. Federal Board (FBISE) and BISE KPK boards.
3. Sindh boards (BSEK, BIEK, Hyderabad, Sukkur, Larkana, Mirpurkhas, SBA).
4. Balochistan, AJK Mirpur, KIU, AKU-EB and ZUEB.

## Hub update on each launch

- Add an internal link to the new board page on the hub card.
- Replace "Gazette PDF not uploaded yet" on that card with the verified status.
- Update the hub stats ("Gazette PDFs online") and `dateModified`.
- Update `/keyword-map.md` with the target queries for that board.

## Verification checklist for each PDF

- Source: official board website or official board notification only.
- Record board, class, year, session, source URL and check date.
- Do not invent PDF links, result dates or roll number data.
- If a source cannot be checked, keep the "not uploaded yet" state.
