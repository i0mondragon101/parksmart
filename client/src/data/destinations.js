// Approximate coordinates for common Chico State destinations.
// Used to compute distance and walking time to each parking location.
export const DESTINATIONS = [
  { name: 'Plumas Hall', lat: 39.7295853, lng: -121.8481101 },
  { name: 'Library', lat: 39.7282, lng: -121.8462 },
  { name: 'Student Union', lat: 39.727885, lng: -121.845067 },
  { name: 'BMU', lat: 39.727885, lng: -121.845067 }
];

export function findDestination(name) {
  if (!name) return null;
  const lower = name.trim().toLowerCase();
  return DESTINATIONS.find((d) => d.name.toLowerCase() === lower) || null;
}
