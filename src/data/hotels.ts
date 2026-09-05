import type { Hotel } from "@/domain";

export const hotels: Hotel[] = [
  {
    id: "salt-house",
    name: "The Salt House",
    place: "Portloe",
    region: "Cornwall",
    latitude: 50.233,
    longitude: -4.932,
    blurb:
      "A former pilchard loft above a working quay. Breakfast is toast and yesterday's weather, served in the porch.",
    issue: "Shore",
  },
  {
    id: "olive-press",
    name: "The Olive Press",
    place: "Ostuni",
    region: "Puglia",
    latitude: 40.729,
    longitude: 17.578,
    blurb:
      "Whitewashed rooms around a courtyard that still smells faintly of crushed fruit in late September.",
    issue: "Grove",
  },
  {
    id: "cedar-station",
    name: "Cedar Station",
    place: "Hood River",
    region: "Oregon",
    latitude: 45.705,
    longitude: -121.521,
    blurb:
      "A timber signal house on the Columbia. Trains still pass at 2 a.m.; nobody minds.",
    issue: "River",
  },
  {
    id: "glass-kiln",
    name: "The Glass Kiln",
    place: "Murano",
    region: "Veneto",
    latitude: 45.458,
    longitude: 12.353,
    blurb:
      "Three rooms over a quiet furnace yard. The lagoon is two minutes if you walk like a local.",
    issue: "Lagoon",
  },
];
