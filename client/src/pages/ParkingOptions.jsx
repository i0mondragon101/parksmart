import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { api, normalizeLocation, normalizeReport, latestConditionByLocation } from '../api/client';
import { distanceMiles, formatDistance, walkingMinutes, getCurrentPosition } from '../utils/geo';
import { findDestination } from '../data/destinations';

const MOCK_OPTIONS = [
  {
    id: 1, name: 'Plumas Hall Courtyard', distance: '0.1 miles', permit: 'Permit Required',
    cost: '$2.00/hour', availability: 'Open', walkingTime: '3 min', lat: 39.7297, lng: -121.8478
  },
  {
    id: 2, name: 'Student Services Center Lot', distance: '0.4 miles', permit: 'Permit Required',
    cost: '$2.00/hour', availability: 'Nearly Full', walkingTime: '7 min', lat: 39.7288, lng: -121.8420
  },
  {
    id: 3, name: 'Meriam Library Northside', distance: '0.2 miles', permit: 'Permit Required',
    cost: '$2.00/hour', availability: 'Open', walkingTime: '4 min', lat: 39.7293, lng: -121.8464
  },
  {
    id: 4, name: 'Parking Structure #2', distance: '0.3 miles', permit: 'Permit Required',
    cost: '$3.00/hour', availability: 'Full', walkingTime: '5 min', lat: 39.7276, lng: -121.8448
  }
];

function ParkingOptions() {
  const location = useLocation();
  const navigate = useNavigate();
  const { destination } = location.state || { destination: 'Sample Destination' };
  const [userLocation, setUserLocation] = useState(null);
  const [locationStatus, setLocationStatus] = useState('loading');
  const [options, setOptions] = useState(MOCK_OPTIONS);

  const requestLocation = () => {
    setLocationStatus('loading');
    getCurrentPosition()
      .then((coords) => {
        setUserLocation(coords);
        setLocationStatus('ready');
      })
      .catch(() => setLocationStatus('unavailable'));
  };

  useEffect(() => {
    requestLocation();
  }, []);

  useEffect(() => {
    let cancelled = false;
    Promise.all([api.getParkingLocations(), api.getParkingReports()])
      .then(([locations, reports]) => {
        if (cancelled) return;
        const conditions = latestConditionByLocation(reports.map(normalizeReport));
        const dest = findDestination(destination);
        setOptions(
          locations.map(normalizeLocation).map((loc) => {
            const miles = dest ? distanceMiles(dest.lat, dest.lng, loc.lat, loc.lng) : null;
            return {
              ...loc,
              distance: miles != null ? formatDistance(miles) : '—',
              walkingTime: miles != null ? `${walkingMinutes(miles)} min` : '—',
              availability: conditions.get(loc.id) || 'No reports'
            };
          })
        );
      })
      .catch(() => {
        // API unreachable — keep sample data
      });
    return () => {
      cancelled = true;
    };
  }, [destination]);

  const handleSelectParking = (option) => {
    navigate('/conditions', { state: { destination, parkingOption: option } });
  };

  return (
    <div className="page">
      <h1>Parking Options</h1>
      <p>Destination: <strong>{destination}</strong></p>
      <p>View and compare parking options near your destination.</p>

      {locationStatus === 'unavailable' && (
        <p className="location-note">
          Location access is off — distances from you are hidden.{` `}
          <button type="button" className="link-button" onClick={requestLocation}>
            Try again
          </button>
        </p>
      )}

      <div className="parking-options-list">
        {options.map((option) => {
          const distFromUser =
            userLocation && option.lat != null && option.lng != null
              ? distanceMiles(userLocation.lat, userLocation.lng, option.lat, option.lng)
              : null;
          const isFull = option.availability === 'Full';
          const availabilityClass = option.availability.toLowerCase().replace(/[^a-z]+/g, '-');
          return (
            <div key={option.id} className="parking-option-card">
              <h3>{option.name}</h3>
              <div className="option-details">
                <p className="key-detail"><strong>Distance:</strong> {option.distance}</p>
                {distFromUser != null && (
                  <p className="from-you">
                    <strong>From you:</strong> {formatDistance(distFromUser)} (~{walkingMinutes(distFromUser)} min walk)
                  </p>
                )}
                <div className="permit-info key-detail">
                  <p><strong>Permit Requirement:</strong></p>
                  <p className="permit-text">{option.permit}</p>
                </div>
                <p><strong>Walking Time:</strong> {option.walkingTime}</p>
                <p><strong>Cost:</strong> {option.cost}</p>
                <p>
                  <strong>Availability:</strong>{' '}
                  <span className={`availability ${availabilityClass}`}>
                    {option.availability}
                  </span>
                </p>
              </div>
              <button
                onClick={() => handleSelectParking(option)}
                className="btn-primary"
                disabled={isFull}
              >
                {isFull ? 'Full - Select Another' : 'View Details'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ParkingOptions;
