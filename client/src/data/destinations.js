// Approximate coordinates for common Chico State destinations.
// Used to compute distance and walking time to each parking location.
export const DESTINATIONS = [
  { name: 'Plumas Hall', lat: 39.7295, lng: -121.8395 },
  { name: 'Library', lat: 39.7304, lng: -121.8389 },
  { name: 'Student Union', lat: 39.7289, lng: -121.8382 },
  { name: 'BMU', lat: 39.7312, lng: -121.8357 }
];

export function findDestination(name) {
  if (!name) return null;
  const lower = name.trim().toLowerCase();
  return DESTINATIONS.find((d) => d.name.toLowerCase() === lower) || null;
}
