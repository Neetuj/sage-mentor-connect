-- Read-only live regression checks: every result must be true.
SELECT
 NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='team_members' AND column_name='email') AS public_profiles_exclude_email,
 EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='team_member_contacts' AND cmd='ALL' AND qual='is_admin()' AND with_check='is_admin()' AND roles=ARRAY['authenticated']::name[]) AS contacts_admin_only,
 (SELECT relrowsecurity FROM pg_class WHERE oid='public.team_member_contacts'::regclass) AS contact_protection_enabled,
 NOT (SELECT prosecdef FROM pg_proc WHERE oid='public.save_team_member(uuid,jsonb,text)'::regprocedure) AS save_obeys_caller_permissions,
 NOT has_function_privilege('anon','public.save_team_member(uuid,jsonb,text)','EXECUTE') AS anonymous_save_denied;