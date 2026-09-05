# Hotel Booking

A travel-magazine booking slice: four houses, eight rooms, dates that matter. Inventory is mock, but it runs out. Holds live in this browser only.

![Opening spread](docs/shore-issue.png)

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You should see a cream masthead (**Hotel Booking**, Shore Issue), an opening line about Portloe, and four house notes.

Then:

1. **Search nights** — set arrive / depart / headcount.
2. Open a room plate and **hold these nights**.
3. Confirm in the ledger. **Held stays** lists what you claimed; releasing a hold puts the key back.

No accounts, no payments. Seed stock is in `src/data`. Stay rules are in `src/domain`.

![Date line with room plates](docs/date-line.png)

## Layout

- `src/domain` — stay dates, pricing, remaining keys
- `src/data` — hotels, rooms, scarce nights, local ledger
- `src/ui` — masthead, date line, room plates

## License

MIT
