DROP POLICY "Anyone can view team members" ON public.team_members;
REVOKE SELECT ON public.team_members FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.team_members TO authenticated;
CREATE VIEW public.public_team_members WITH (security_barrier = true) AS
SELECT id, name, role, location, latitude, longitude, bio, profile_image_url, school, created_at, updated_at
FROM public.team_members;
REVOKE ALL ON public.public_team_members FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.public_team_members TO anon, authenticated, service_role;
COMMENT ON VIEW public.public_team_members IS 'Read-only public team profiles. Intentionally uses view-owner access to expose only explicitly listed public fields; email is excluded. The underlying table remains admin-only through RLS.';