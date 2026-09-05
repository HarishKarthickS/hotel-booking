# Hotel Booking

Four houses, eight rooms, dates that matter. Inventory is mock, but it runs out. Holds live in this browser only.

Restyle note: the UI is a **1970s airline timetable** (TWA orange `#E35205` + navy `#001F3F`, Bungee + Cabin). Search is a fare grid; rooms are fare rows. A small PAX COPY stub is an accent, not the page.

![Route list](docs/timetable-routes.png)

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You should see a navy masthead (**HOTEL BOOKING**), a route table of four houses, and an orange **OPEN FARE TABLE** control.

Then:

1. **Fare table** — set depart / return / pax.
2. Open a fare row and **hold** those nights.
3. Confirm. **Held PNR** lists what you claimed; releasing a hold puts the seat back.

No accounts, no payments. Seed stock is in `src/data`. Stay rules are in `src/domain`.

![Fare table with room rows](docs/timetable-fares.png)

## Layout

- `src/domain` — stay dates, pricing, remaining keys
- `src/data` — hotels, rooms, scarce nights, local ledger
- `src/ui` — masthead, timetable search, fare rows

## License

MIT
