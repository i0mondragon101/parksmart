import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const [destination, setDestination] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (destination.trim()) {
      navigate('/parking-options', { state: { destination } });
    }
  };

  const quickSelect = (dest) => {
    navigate('/parking-options', { state: { destination: dest } });
  };

  return (
    <div className="page">
      <div className="home-intro">
        <h1>Welcome to ParkSmart!</h1>
        <p>Say goodbye to parking stress. Tell us where you're headed and we'll help you find the best spot near your class.</p>
      </div>

      <form onSubmit={handleSubmit} className="destination-form">
        <div className="form-group">
          <label htmlFor="destination">Campus Destination:</label>
          <input
            type="text"
            id="destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="e.g., Plumas Hall, Library, Student Union"
            required
          />
        </div>
        <button type="submit" className="btn-primary">
          Find Parking
        </button>
      </form>

      <div className="quick-destinations">
        <h3>Quick Select:</h3>
        <div className="destination-buttons">
          <button type="button" onClick={() => quickSelect('Plumas Hall')} className="btn-secondary">
            Plumas Hall
          </button>
          <button type="button" onClick={() => quickSelect('Library')} className="btn-secondary">
            Library
          </button>
          <button type="button" onClick={() => quickSelect('Student Union')} className="btn-secondary">
            Student Union
          </button>
          <button type="button" onClick={() => quickSelect('BMU')} className="btn-secondary">
            BMU
          </button>
        </div>
      </div>

      <div className="features">
        <h2>Features</h2>
        <ul>
          <li>Enter a campus destination and view parking options</li>
          <li>View parking locations, reported conditions, permit requirements, and costs</li>
          <li>View current parking conditions and recent user reports with timestamps</li>
          <li>Submit parking-condition updates</li>
          <li>Receive driving and walking directions</li>
          <li>Access your most recent route and parking location</li>
        </ul>
      </div>
    </div>
  );
}

export default Home;
