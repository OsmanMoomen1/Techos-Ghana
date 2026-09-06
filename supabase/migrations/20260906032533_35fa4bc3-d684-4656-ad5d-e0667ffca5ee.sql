ALTER TABLE public.services ADD COLUMN IF NOT EXISTS image_url text;
ALTER TABLE public.services ADD COLUMN IF NOT EXISTS link_url text;
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS link_url text;

CREATE POLICY "Admins manage site images"
ON storage.objects FOR ALL TO authenticated
USING (bucket_id = 'site-images' AND public.has_role(auth.uid(), 'admin'))
WITH CHECK (bucket_id = 'site-images' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone can read site images"
ON storage.objects FOR SELECT TO anon, authenticated
USING (bucket_id = 'site-images');