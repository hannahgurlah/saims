BEGIN;

-- SAIMS uses its own server-side sessions. Database access belongs to the
-- server's service_role, not Supabase anon/authenticated clients.
ALTER TABLE public.teachers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stock_movements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.app_users ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.teachers, public.inventory_items,
  public.stock_movements, public.app_users, public.inventory_listing
  FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.teachers,
  public.inventory_items, public.stock_movements, public.app_users TO service_role;
GRANT SELECT ON TABLE public.inventory_listing TO service_role;

-- Views otherwise run with the owner's privileges and can bypass table RLS.
ALTER VIEW public.inventory_listing SET (security_invoker = true);

-- Some installations have not yet applied the optional book catalog migration.
DO $$
BEGIN
  IF to_regclass('public.book_catalog') IS NOT NULL THEN
    ALTER TABLE public.book_catalog ENABLE ROW LEVEL SECURITY;
    REVOKE ALL ON TABLE public.book_catalog FROM PUBLIC, anon, authenticated;
    GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.book_catalog TO service_role;
  END IF;
END;
$$;

COMMIT;
