BEGIN;

-- Runs as the server role, with transfer and removal in one transaction.
CREATE OR REPLACE FUNCTION public.transfer_and_delete_teacher(
  source_teacher_id text,
  replacement_teacher_id text DEFAULT NULL
) RETURNS void
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
DECLARE
  source_school text;
  replacement_school text;
BEGIN
  -- Lock in a stable order. These locks also block new FK assignments while removing.
  PERFORM id FROM public.teachers
    WHERE id IN (source_teacher_id, replacement_teacher_id) ORDER BY id FOR UPDATE;
  SELECT school_name INTO source_school FROM public.teachers WHERE id = source_teacher_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Personnel not found' USING ERRCODE = 'P0002';
  END IF;
  IF replacement_teacher_id IS NOT NULL THEN
    SELECT school_name INTO replacement_school FROM public.teachers WHERE id = replacement_teacher_id;
    IF NOT FOUND OR replacement_teacher_id = source_teacher_id
      OR replacement_school IS DISTINCT FROM source_school THEN
      RAISE EXCEPTION 'Choose another personnel in the same office or school';
    END IF;
  END IF;
  IF EXISTS (SELECT 1 FROM public.inventory_items WHERE assigned_teacher_id = source_teacher_id) THEN
    IF replacement_teacher_id IS NULL THEN
      RAISE EXCEPTION 'Select personnel to receive the assigned items before removal';
    END IF;
    UPDATE public.inventory_items
      SET assigned_teacher_id = replacement_teacher_id, updated_at = CURRENT_TIMESTAMP
      WHERE assigned_teacher_id = source_teacher_id;
  END IF;
  DELETE FROM public.teachers WHERE id = source_teacher_id;
END;
$$;

REVOKE ALL ON FUNCTION public.transfer_and_delete_teacher(text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.transfer_and_delete_teacher(text, text) TO service_role;
COMMIT;
