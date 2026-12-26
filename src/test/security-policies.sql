-- Read-only regression checks for the public submission access predicate.
-- Each row must return passed = true when run against the connected project.
WITH base AS (
  SELECT '{"form_type":"student","name":"SAGE Student","email":"student@example.org"}'::json AS value
), cases(label, patch, expected) AS (
  VALUES
    ('valid public submission', '{}'::jsonb, true),
    ('unknown form type', '{"form_type":"admin"}'::jsonb, false),
    ('missing name', '{"name":null}'::jsonb, false),
    ('blank name', '{"name":" "}'::jsonb, false),
    ('invalid email', '{"email":"not-an-email"}'::jsonb, false),
    ('invalid parent email', '{"parent_email":"not-an-email"}'::jsonb, false),
    ('optional empty parent email', '{"parent_email":""}'::jsonb, true),
    ('oversized additional information', jsonb_build_object('additional_info', repeat('x', 3001)), false),
    ('oversized city', jsonb_build_object('city', repeat('x', 101)), false)
)
SELECT label,
  public.is_valid_public_submission(
    json_populate_record(NULL::public.submissions, (base.value::jsonb || cases.patch)::json)
  ) = expected AS passed
FROM base CROSS JOIN cases;