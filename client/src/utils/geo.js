const EARTH_RADIUS_MILES = 3958.8;
const WALKING_SPEED_MPH = 3.1;

export function distanceMiles(lat1, lng1, lat2, lng2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_MILES * Math.asin(Math.sqrt(a));
}

export function formatDistance(miles) {
  if (miles < 0.1) return `${Math.round(miles * 5280)} ft`;
  return `${miles.toFixed(1)} mi`;
}

export function walkingMinutes(miles) {
  return Math.max(1, Math.round((miles / WALKING_SPEED_MPH) * 60));
}

export function getCurrentPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      reject,
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  });
}

const coordString = ({ lat, lng }) => `${lat},${lng}`;

const placeParam = (place) => {
  if (place == null) return '';
  if (typeof place === 'object') {
    return place.lat != null ? coordString(place) : place.name || '';
  }
  return place;
};

// Opens turn-by-turn directions in the device's maps app.
// Omitting `origin` lets the maps app use the device's current location.
export function directionsUrl({ origin, destination, mode = 'driving' }) {
  const params = new URLSearchParams({ api: '1', travelmode: mode });
  const originParam = placeParam(origin);
  if (originParam) params.set('origin', originParam);
  params.set('destination', placeParam(destination));
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}
