-- Seed parking locations near Chico State campus
insert into parking_locations (location_name, latitude, longitude, permit_requirement, parking_cost) values
  ('Lot C - West Campus', 39.7274, -121.8395, 'Student Permit Required', 2.00),
  ('Lot D - Student Services', 39.7284, -121.8375, 'Any Permit', 1.50),
  ('Structure II - North', 39.7304, -121.8365, 'Faculty/Staff Permit', 3.00),
  ('Lot A - Library', 39.7294, -121.8385, 'No Permit Required', 0),
  ('Seminary Parking Structure', 39.7264, -121.8405, 'Student Permit Required', 2.50),
  ('Lot B - BMU', 39.7314, -121.8355, 'Any Permit', 1.00)
on conflict do nothing;
