import { NavLink } from 'react-router-dom';

function Navigation() {
  return (
    <nav>
      <ul>
        <li><NavLink to="/" end>Home</NavLink></li>
        <li><NavLink to="/parking-options">Parking Options</NavLink></li>
        <li><NavLink to="/conditions">Parking Conditions</NavLink></li>
        <li><NavLink to="/reports">Reports</NavLink></li>
        <li><NavLink to="/report-condition">Report Condition</NavLink></li>
        <li><NavLink to="/navigation">Navigation</NavLink></li>
      </ul>
    </nav>
  );
}

export default Navigation;
