CREATE OR REPLACE FUNCTION public.is_valid_public_submission(s public.submissions)
RETURNS boolean LANGUAGE sql IMMUTABLE SECURITY INVOKER SET search_path = public
AS $$ SELECT coalesce(
 s.form_type IN ('student','tutor','volunteer','seminar')
 AND length(trim(s.name)) BETWEEN 2 AND 100
 AND length(s.email) BETWEEN 3 AND 255
 AND s.email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
 AND coalesce(length(s.school),0) <= 200
 AND coalesce(length(s.grade_level),0) <= 100
 AND coalesce(length(s.city),0) <= 100
 AND coalesce(length(s.state),0) <= 100
 AND coalesce(length(s.interests),0) <= 2000
 AND coalesce(length(s.additional_info),0) <= 3000
 AND (s.parent_email IS NULL OR s.parent_email = '' OR (length(s.parent_email) <= 255 AND s.parent_email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$')),
 false) $$;
REVOKE ALL ON FUNCTION public.is_valid_public_submission(public.submissions) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_valid_public_submission(public.submissions) TO anon, authenticated, service_role;
ALTER POLICY "Anyone can submit forms" ON public.submissions TO anon, authenticated WITH CHECK (public.is_valid_public_submission(submissions));
ALTER POLICY "Anyone can view site settings" ON public.site_settings TO anon, authenticated USING (setting_key = 'seminar_section_visible');