CREATE TABLE public.visitor_comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL DEFAULT 'Pengunjung' CHECK (char_length(name) BETWEEN 1 AND 60),
  body text NOT NULL CHECK (char_length(body) BETWEEN 2 AND 500),
  avatar text CHECK (avatar IS NULL OR (char_length(avatar) <= 150000 AND avatar LIKE 'data:image/%')),
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT ON public.visitor_comments TO anon, authenticated;
GRANT ALL ON public.visitor_comments TO service_role;

ALTER TABLE public.visitor_comments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read comments" ON public.visitor_comments
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "Anyone can post a comment" ON public.visitor_comments
  FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE INDEX visitor_comments_created_at_idx ON public.visitor_comments (created_at DESC);