DROP VIEW public.public_team_members;
CREATE TABLE public.team_member_contacts (
 member_id uuid PRIMARY KEY REFERENCES public.team_members(id) ON DELETE CASCADE,
 email text,
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.team_member_contacts TO authenticated;
GRANT ALL ON public.team_member_contacts TO service_role;
ALTER TABLE public.team_member_contacts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Only admins manage team contacts" ON public.team_member_contacts FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE TRIGGER update_team_member_contacts_updated_at BEFORE UPDATE ON public.team_member_contacts FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.team_member_contacts(member_id,email) SELECT id,email FROM public.team_members WHERE email IS NOT NULL;
ALTER TABLE public.team_members DROP COLUMN email;
GRANT SELECT ON public.team_members TO anon;
CREATE POLICY "Anyone can view team members" ON public.team_members FOR SELECT TO anon, authenticated USING (true);
CREATE FUNCTION public.save_team_member(member_id uuid, member_data jsonb, contact_email text DEFAULT NULL)
RETURNS uuid LANGUAGE plpgsql SECURITY INVOKER SET search_path = public AS $$
DECLARE saved_id uuid;
BEGIN
 IF NOT public.is_admin() THEN RAISE EXCEPTION 'Admin access required'; END IF;
 IF member_id IS NULL THEN
 INSERT INTO public.team_members(name,role,location,latitude,longitude,school,profile_image_url)
 VALUES(member_data->>'name',member_data->>'role',member_data->>'location',(member_data->>'latitude')::numeric,(member_data->>'longitude')::numeric,member_data->>'school',member_data->>'profile_image_url') RETURNING id INTO saved_id;
 ELSE
 UPDATE public.team_members SET name=member_data->>'name',role=member_data->>'role',location=member_data->>'location',latitude=(member_data->>'latitude')::numeric,longitude=(member_data->>'longitude')::numeric,school=member_data->>'school',profile_image_url=member_data->>'profile_image_url' WHERE id=member_id RETURNING id INTO saved_id;
 IF saved_id IS NULL THEN RAISE EXCEPTION 'Team member not found'; END IF;
 END IF;
 INSERT INTO public.team_member_contacts(member_id,email) VALUES(saved_id,contact_email) ON CONFLICT ON CONSTRAINT team_member_contacts_pkey DO UPDATE SET email=EXCLUDED.email;
 RETURN saved_id;
END;
$$;
REVOKE ALL ON FUNCTION public.save_team_member(uuid,jsonb,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.save_team_member(uuid,jsonb,text) TO authenticated;
