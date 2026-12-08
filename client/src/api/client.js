const BASE_URL = import.meta.env.VITE_API_URL || '/api/v1';

export function getStudentKey() {
  let key = localStorage.getItem('parksmart_student_key');
  if (!key) {
    key = crypto.randomUUID();
    localStorage.setItem('parksmart_student_key', key);
  }
  return key;
}

async function apiFetch(path, { method = 'GET', body, student = false } = {}) {
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  if (student) headers['x-student-key'] = getStudentKey();

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `API error ${res.status}`);
  }

  if (res.status === 204) return null;
  return res.json();
}

export const api = {
  getParkingLocations: () => apiFetch('/parking-locations?limit=100'),
  getParkingReports: (locationId) =>
    apiFetch(`/parking-reports${locationId ? `?parking_location_id=${locationId}&limit=50` : '?limit=100'}`),
  createParkingReport: (parkingLocationId, reportedCondition) =>
    apiFetch('/parking-reports', {
      method: 'POST',
      student: true,
      body: { parking_location_id: parkingLocationId, reported_condition: reportedCondition }
    }),
  getRecentRoute: () => apiFetch('/recent-routes', { student: true }),
  saveRecentRoute: (parkingLocationId, routeStartedAt) =>
    apiFetch('/recent-routes', {
      method: 'PUT',
      student: true,
      body: { parking_location_id: parkingLocationId, route_started_at: routeStartedAt }
    })
};

export function normalizeLocation(row) {
  return {
    id: row.parking_location_id,
    name: row.location_name,
    permit: row.permit_requirement || 'No Permit Required',
    cost:
      row.parking_cost == null || Number(row.parking_cost) === 0
        ? 'Free'
        : `$${Number(row.parking_cost).toFixed(2)}/hour`,
    lat: Number(row.latitude),
    lng: Number(row.longitude)
  };
}

export function normalizeReport(row) {
  return {
    id: row.parking_report_id,
    condition: row.reported_condition,
    timestamp: row.submitted_at,
    reporter: 'Anonymous',
    locationId: row.parking_location_id
  };
}

export function latestConditionByLocation(reports) {
  const latest = new Map();
  for (const report of reports) {
    if (!latest.has(report.locationId)) {
      latest.set(report.locationId, report.condition);
    }
  }
  return latest;
}
