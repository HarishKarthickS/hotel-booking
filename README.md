# Hotel Booking

Four houses, eight rooms, dates that matter. Inventory is mock, but it runs out. Holds live in this browser only.

Search by destination, check-in, check-out, and guests, then inspect rooms and their nightly prices.

![Home search and places](docs/stays-home.png)

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You should see a blue header (**Hotel Booking**), a date/guest search bar, and white cards for the four houses.

Then:

1. **Search** — set destination, check-in, check-out, and guests.
2. Open a result card and **Reserve**.
3. Confirm. **Bookings** lists what you claimed; cancel puts the room back.

No accounts, no payments. Seed stock is in `src/data`. Stay rules are in `src/domain`.

![Search results with prices](docs/stays-results.png)

## Layout

- `src/domain` — stay dates, pricing, remaining keys
- `src/data` — hotels, rooms, scarce nights, local ledger
- `src/ui` — header, search bar, result cards

## License

MIT
