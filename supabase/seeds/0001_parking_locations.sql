-- Seed parking locations near Chico State campus (real lot names, approx coordinates)
insert into parking_locations (location_name, latitude, longitude, permit_requirement, parking_cost) values
  ('Plumas Hall Courtyard', 39.7297, -121.8478, 'Permit Required', 2.00),
  ('Student Services Center Lot', 39.7288, -121.8420, 'Permit Required', 2.00),
  ('Parking Structure #2', 39.7276, -121.8448, 'Permit Required', 3.00),
  ('Meriam Library Northside', 39.7293, -121.8464, 'Permit Required', 2.00),
  ('Parking Structure #1', 39.7262, -121.8462, 'Permit Required', 3.00),
  ('Hazel Lot', 39.7268, -121.8452, 'Permit Required', 1.50)
on conflict do nothing;
