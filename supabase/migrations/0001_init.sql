-- ParkSmart schema (Level 3 spec: STUDENT, PARKING_LOCATION, PARKING_REPORT, RECENT_ROUTE)

create table if not exists students (
  student_id uuid primary key default gen_random_uuid(),
  email text unique not null,
  display_name text,
  created_at timestamptz not null default now()
);

create table if not exists parking_locations (
  parking_location_id uuid primary key default gen_random_uuid(),
  location_name text not null,
  latitude numeric not null,
  longitude numeric not null,
  permit_requirement text,
  parking_cost numeric
);

create table if not exists parking_reports (
  parking_report_id uuid primary key default gen_random_uuid(),
  student_id uuid not null references students(student_id),
  parking_location_id uuid not null references parking_locations(parking_location_id),
  reported_condition text not null check (reported_condition in ('Open', 'Nearly Full', 'Full')),
  submitted_at timestamptz not null default now(),
  verification_status text
);

create table if not exists recent_routes (
  recent_route_id uuid primary key default gen_random_uuid(),
  student_id uuid unique not null references students(student_id),
  parking_location_id uuid not null references parking_locations(parking_location_id),
  route_started_at timestamptz not null,
  updated_at timestamptz not null default now()
);

create index if not exists idx_parking_reports_location on parking_reports(parking_location_id, submitted_at desc);
create index if not exists idx_parking_reports_student on parking_reports(student_id);
