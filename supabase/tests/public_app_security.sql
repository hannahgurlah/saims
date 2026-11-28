-- Read-only assertions; run with supabase db query --linked --file <this file>.
BEGIN;
DO $$
DECLARE
  relation_name text;
  client_role text;
  operation text;
BEGIN
  FOREACH relation_name IN ARRAY ARRAY['teachers', 'inventory_items', 'stock_movements', 'app_users', 'book_catalog'] LOOP
    IF to_regclass('public.' || relation_name) IS NULL THEN
      CONTINUE;
    END IF;
    IF NOT (SELECT relrowsecurity FROM pg_class WHERE oid = to_regclass('public.' || relation_name)) THEN
      RAISE EXCEPTION 'RLS disabled on %', relation_name;
    END IF;
    FOREACH client_role IN ARRAY ARRAY['anon', 'authenticated'] LOOP
      FOREACH operation IN ARRAY ARRAY['SELECT', 'INSERT', 'UPDATE', 'DELETE', 'TRUNCATE', 'REFERENCES', 'TRIGGER'] LOOP
        IF has_table_privilege(client_role, 'public.' || relation_name, operation) THEN
          RAISE EXCEPTION '% retains % on %', client_role, operation, relation_name;
        END IF;
      END LOOP;
    END LOOP;
    FOREACH operation IN ARRAY ARRAY['SELECT', 'INSERT', 'UPDATE', 'DELETE'] LOOP
      IF NOT has_table_privilege('service_role', 'public.' || relation_name, operation) THEN
        RAISE EXCEPTION 'Server missing % on %', operation, relation_name;
      END IF;
    END LOOP;
  END LOOP;
  IF NOT EXISTS (SELECT 1 FROM pg_class WHERE oid = 'public.inventory_listing'::regclass AND reloptions @> ARRAY['security_invoker=true']) THEN
    RAISE EXCEPTION 'Inventory view bypasses RLS';
  END IF;
  FOREACH client_role IN ARRAY ARRAY['anon', 'authenticated'] LOOP
    IF has_table_privilege(client_role, 'public.inventory_listing', 'SELECT') THEN
      RAISE EXCEPTION '% can access inventory view', client_role;
    END IF;
  END LOOP;
END;
$$;
ROLLBACK;
