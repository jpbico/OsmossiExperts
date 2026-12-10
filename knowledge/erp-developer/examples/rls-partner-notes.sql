-- Row Level Security pattern from the Supabase RLS guide: enable RLS on every exposed
-- table, write one policy per operation, scope it to a role, index the filtered column.
-- Self-contained: it creates stand-ins for Supabase's roles and auth.uid() so it runs
-- on plain Postgres. In Supabase, skip the "stand-in" block.
-- Run: psql -v ON_ERROR_STOP=1 -f rls-partner-notes.sql

-- stand-in block (Supabase already has these)
DROP SCHEMA IF EXISTS auth CASCADE; CREATE SCHEMA auth;
DO $$ BEGIN CREATE ROLE authenticated NOLOGIN; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN CREATE ROLE anon NOLOGIN; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE
  AS $$ SELECT nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
GRANT USAGE ON SCHEMA auth TO authenticated, anon;

-- the real pattern
DROP TABLE IF EXISTS public.partner_notes;
CREATE TABLE public.partner_notes (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  owner_id uuid NOT NULL,
  body text NOT NULL
);
CREATE INDEX partner_notes_owner_idx ON public.partner_notes (owner_id);
ALTER TABLE public.partner_notes ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT ON public.partner_notes TO authenticated;   -- anon gets nothing

CREATE POLICY "partners read own notes" ON public.partner_notes
  FOR SELECT TO authenticated USING ((SELECT auth.uid()) = owner_id);
CREATE POLICY "partners add own notes" ON public.partner_notes
  FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = owner_id);

INSERT INTO public.partner_notes (owner_id, body) VALUES
  ('11111111-1111-1111-1111-111111111111', 'note A'),
  ('22222222-2222-2222-2222-222222222222', 'note B');

-- proof: partner A sees one row, cannot write as B, and anon sees nothing
SET ROLE authenticated;
SET request.jwt.claim.sub = '11111111-1111-1111-1111-111111111111';
SELECT 'partner A sees ' || count(*) || ' row(s)' AS check FROM public.partner_notes;
DO $$ BEGIN
  INSERT INTO public.partner_notes (owner_id, body) VALUES ('22222222-2222-2222-2222-222222222222', 'forged');
  RAISE EXCEPTION 'FAIL: insert as another partner was allowed';
EXCEPTION WHEN insufficient_privilege THEN RAISE NOTICE 'PASS: insert as another partner refused';
END $$;
RESET ROLE;
SET ROLE anon;
DO $$ BEGIN
  PERFORM 1 FROM public.partner_notes;
  RAISE EXCEPTION 'FAIL: anon could read';
EXCEPTION WHEN insufficient_privilege THEN RAISE NOTICE 'PASS: anon has no access';
END $$;
RESET ROLE;
