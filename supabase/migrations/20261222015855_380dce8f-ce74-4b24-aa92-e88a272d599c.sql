DO $body$ DECLARE definition text; BEGIN
SELECT pg_get_functiondef('public.validate_portal_submission()'::regprocedure) INTO definition;
definition:=replace(definition,'actual_size bigint;', 'actual_size bigint; file_prefix text;');
definition:=replace(definition,$old$IF TG_TABLE_NAME='tutor_applications' THEN$old$, $new$IF TG_OP='INSERT' THEN NEW.created_at:=now(); END IF; IF TG_TABLE_NAME='tutor_applications' THEN file_prefix:=NEW.id::text||'/';$new$);
definition:=replace(definition,$old$file_bucket:='volunteer-evidence';$old$, $new$file_bucket:='volunteer-evidence'; file_prefix:=NEW.user_id::text||'/'||NEW.id::text||'/';$new$);
definition:=replace(definition,$old$(TG_TABLE_NAME='tutor_applications' AND file_path NOT LIKE NEW.id::text||'/%') OR (TG_TABLE_NAME='volunteer_hours' AND file_path NOT LIKE NEW.user_id::text||'/'||NEW.id::text||'/%')$old$, $new$file_path NOT LIKE file_prefix||'%'$new$);
EXECUTE definition;
END $body$;
DROP POLICY "Volunteer upload own evidence" ON storage.objects;
CREATE POLICY "Volunteer upload own evidence" ON storage.objects FOR INSERT TO authenticated WITH CHECK(bucket_id IN ('volunteer-evidence','volunteer-signoffs') AND (storage.foldername(name))[1]=auth.uid()::text AND (storage.foldername(name))[2] ~ '^[0-9a-f-]{36}$' AND (metadata->>'size')::bigint>0 AND (metadata->>'size')::bigint<=CASE WHEN bucket_id='volunteer-evidence' AND metadata->>'mimetype' IN ('video/mp4','video/quicktime') THEN 52428800 ELSE 10485760 END AND NOT EXISTS(SELECT 1 FROM public.volunteer_hours h WHERE h.id::text=(storage.foldername(name))[2] AND h.status<>'Pending'));