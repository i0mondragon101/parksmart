import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { api, normalizeLocation } from '../api/client';

function ReportCondition() {
  const location = useLocation();
  const navigate = useNavigate();
  const { parkingOption } = location.state || {};
  const [condition, setCondition] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [locations, setLocations] = useState([]);
  const [selectedId, setSelectedId] = useState(parkingOption?.id || '');

  useEffect(() => {
    api
      .getParkingLocations()
      .then((rows) => setLocations(rows.map(normalizeLocation)))
      .catch(() => {});
  }, []);

  const selectedLocation = locations.find((l) => l.id === selectedId);
  const reportTarget = selectedLocation || parkingOption;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (condition && reportTarget?.id) {
      if (typeof reportTarget.id === 'string') {
        api.createParkingReport(reportTarget.id, condition).catch(() => {});
      }
      setSubmitted(true);
      setTimeout(() => {
        navigate('/reports');
      }, 2000);
    }
  };

  if (submitted) {
    return (
      <div className="page">
        <h1>Report Submitted</h1>
        <div className="success-message">
          <p>Thank you for reporting the parking condition!</p>
          <p>Your report helps other students make informed parking decisions.</p>
          <p>Redirecting to reports page...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>Report Parking Condition</h1>
      <p>Submit a parking condition update to help other students.</p>

      {locations.length > 0 && (
        <div className="form-group location-picker">
          <label htmlFor="parking-location">Parking Location:</label>
          <select
            id="parking-location"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            required
          >
            <option value="">Select a parking location...</option>
            {locations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {reportTarget && (
        <div className="location-info">
          <p><strong>Location:</strong> {reportTarget.name}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="report-form">
        <div className="form-group condition-selector">
          <label htmlFor="condition">Current Parking Condition:</label>
          <select
            id="condition"
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            required
          >
            <option value="">Select condition...</option>
            <option value="Open">Open - Plenty of spaces available</option>
            <option value="Nearly Full">Nearly Full - Limited spaces available</option>
            <option value="Full">Full - No spaces available</option>
          </select>
        </div>

        <button type="submit" className="btn-primary" disabled={!condition || !reportTarget}>
          Submit Report
        </button>
      </form>

      <div className="report-tips">
        <h3>Tips for Accurate Reporting:</h3>
        <ul>
          <li>Report only after you've arrived and observed the actual conditions</li>
          <li>Consider reporting again if conditions change significantly</li>
          <li>Reports help students avoid driving to full parking lots</li>
        </ul>
      </div>
    </div>
  );
}

export default ReportCondition;
