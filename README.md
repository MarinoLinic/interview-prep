# Interview Prep

A browser study app with flashcards for SQL and LINQ, C#, .NET, Python, AI and data, general interview questions, and revision. The SQL Simulator runs a local SQLite database through sql.js and offers challenges, hints, solutions, and a free-query mode.

![SQL flashcards](docs/screenshots/flashcards.png)

![SQL Simulator](docs/screenshots/simulator.png)

![Study workflow diagram](docs/workflow.svg)

## Run locally

```powershell
npm ci
npm run dev
```

Open the Vite URL printed in the terminal. `npm run build` creates `dist/`; `npm run preview` serves that build. `npm run lint` runs ESLint.

## Study

Choose a topic tab. In a flashcard deck, use Left/Right to move and Space to flip. The SQL/LINQ toggle changes the relevant study presentation. In the simulator, select a challenge, enter a query, run it and inspect the returned rows. Hints, explanations and the supplied solution can be revealed separately.

Browser local storage retains selected tabs, syntax mode and deck state. The simulator initializes its sample database in memory; it is a practice environment rather than a connection to an external database. Its LINQ conversion supports the patterns implemented in `src/utils/linqToSql.js`, not arbitrary C# execution. The SQLite WebAssembly binary is served from `public/sql-wasm.wasm`.

## AI and Data

Open **AI and Data** from the main topic bar.

- **Interview cards** (29) cover Python, SQL, generative AI, and screening questions drawn from two past interviews. The prompts are paraphrased and the examples use practice data.
- **Practice cases** (48) cover Python core concepts/edge cases and dictation patterns, SQL execution order/joins/keys/indexes/`NULL` traps, HTML semantics/accessibility, cloud deployment, data pipelines, AI evaluation, REST APIs, Git, teamwork, and the Mock round.
- **Mock round** (8 prompts, ~30 min), under Practice cases, starts with a cold Python dictation drill and steps through project walkthrough, `unique_evens`, SQL `AND`/`OR`, RL Q-table, HTML table, pipeline recovery, and conflicting AI extractions. Open the SQL lab's Free Mode in a second tab to check queries.
- **SQL lab** has 13 runnable exercises on a separate in-memory employees and departments database covering filtering, `AND`/`OR`, `IN`/`BETWEEN`, sorting, `LIKE`, `DISTINCT`, `COUNT(*)` vs `COUNT(col)`, `LIMIT`/ties, `GROUP BY`/`HAVING`, `LEFT JOIN` with filters in `ON`, and `JOIN` + `HAVING` + `AVG`. The lab checks the returned rows and columns. The original SQL Simulator still uses its customer and order examples.

Start with pairwise sums and counting evens. Say the loop, condition, and result aloud before revealing the example. Next, run the filtering, sorting, pattern, grouping, and join exercises. Use the screening and teamwork cards to prepare one real project story you can explain in under a minute. End with a practice case you have not seen before and name one test for your proposed solution.

![AI and Data interview cards](docs/screenshots/ai-data-interview.png)

![AI and Data practice cases on a phone](docs/screenshots/ai-data-practice-mobile.png)

![AI and Data mock round](docs/screenshots/ai-data-mock-round.png)

![AI and Data SQL lab](docs/screenshots/ai-data-sql.png)

## Repository map

| Path | Purpose |
| --- | --- |
| `src/App.jsx` | Topic navigation, syntax choice and keyboard controls |
| `src/components/Flashcards.jsx` | Study decks and local deck state |
| `src/components/SqlSimulator.jsx` | SQLite practice interface |
| `src/components/AiData.jsx` | Interview cards, practice cases, and SQL lab navigation |
| `src/data/aiDataCards.js` and `src/data/aiDataSql.js` | AI and Data decks and the lab dataset with expected results |
| `src/data/` | Flashcards, challenges and database setup |
| `src/utils/linqToSql.js` | Supported LINQ-to-SQL conversions |
| `public/` | Local WebAssembly engine and static assets |
| Root study-plan Markdown files | Longer interview preparation notes |
