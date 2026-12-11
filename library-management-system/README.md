# Library Management System

## Schema Decisions

`Book` references `Genre` via a `genreId` foreign key (`@relation`) rather than embedding genre fields directly on each book for several reasons:

- **Single source of truth & clean updates:** Renaming a genre or updating its description happens in one `Genre` row instead of updating dozens or thousands of `Book` records.
- **Catalog consistency & browsing:** A dedicated `Genre` table prevents typos/casing drift (e.g., `"Sci-Fi"` vs. `"sci-fi"`) and makes it straightforward to list all genres, enforce `onDelete: Restrict` so genres with active books aren't accidentally orphaned, and filter or group catalog items efficiently.
- **Relational integrity:** Foreign keys in PostgreSQL enforce valid genre references at the database level, and `Review` uses foreign keys (`bookId`, `userId`) to link patrons to specific books with a `@@unique([bookId, userId])` constraint so each patron leaves one review per book.

### Prisma vs. Document Database

Moving from a document database to a relational schema in Prisma requires **deciding foreign keys, constraints, and join/include shapes upfront** rather than shaping nested documents ad hoc per query—making cross-entity relationships (like `Book` → `Genre` and `Review` → `Book`/`User`) explicit and enforced by the database rather than duplicated across documents.
