-- roles
CREATE TYPE public.app_role AS ENUM ('admin');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role);
$$;

CREATE POLICY "Users can read own roles" ON public.user_roles
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

-- first signup becomes the sole admin
CREATE OR REPLACE FUNCTION public.grant_first_user_admin()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.user_roles WHERE role = 'admin') THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin');
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created_grant_admin
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.grant_first_user_admin();

CREATE OR REPLACE FUNCTION public.touch_updated_at()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END;
$$;

-- contact messages
CREATE TABLE public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  subject text NOT NULL,
  message text NOT NULL,
  is_read boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.contact_messages TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.contact_messages TO authenticated;
GRANT ALL ON public.contact_messages TO service_role;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can send a message" ON public.contact_messages
  FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Admins can read messages" ON public.contact_messages
  FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update messages" ON public.contact_messages
  FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can delete messages" ON public.contact_messages
  FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- services
CREATE TABLE public.services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  icon text NOT NULL DEFAULT 'Code2',
  features text[] NOT NULL DEFAULT '{}',
  accent text NOT NULL DEFAULT 'blue',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.services TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.services TO authenticated;
GRANT ALL ON public.services TO service_role;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Services are public" ON public.services FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins manage services" ON public.services FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER services_touch BEFORE UPDATE ON public.services FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- portfolio products
CREATE TABLE public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  icon text NOT NULL DEFAULT 'Globe',
  features text[] NOT NULL DEFAULT '{}',
  accent text NOT NULL DEFAULT 'blue',
  category text NOT NULL DEFAULT 'App',
  image_url text,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.products TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.products TO authenticated;
GRANT ALL ON public.products TO service_role;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Products are public" ON public.products FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins manage products" ON public.products FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER products_touch BEFORE UPDATE ON public.products FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- testimonials
CREATE TABLE public.testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text NOT NULL DEFAULT '',
  company text NOT NULL DEFAULT '',
  quote text NOT NULL DEFAULT '',
  initials text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.testimonials TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.testimonials TO authenticated;
GRANT ALL ON public.testimonials TO service_role;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Testimonials are public" ON public.testimonials FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins manage testimonials" ON public.testimonials FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER testimonials_touch BEFORE UPDATE ON public.testimonials FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- site settings (single row)
CREATE TABLE public.site_settings (
  id boolean PRIMARY KEY DEFAULT true,
  name text NOT NULL DEFAULT '',
  tagline text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  whatsapp text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  address text NOT NULL DEFAULT '',
  twitter text NOT NULL DEFAULT '',
  linkedin text NOT NULL DEFAULT '',
  instagram text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT site_settings_single_row CHECK (id)
);
GRANT SELECT ON public.site_settings TO anon;
GRANT SELECT, INSERT, UPDATE ON public.site_settings TO authenticated;
GRANT ALL ON public.site_settings TO service_role;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Settings are public" ON public.site_settings FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins manage settings" ON public.site_settings FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER site_settings_touch BEFORE UPDATE ON public.site_settings FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- seed content
INSERT INTO public.site_settings (id, name, tagline, phone, whatsapp, email, address, twitter, linkedin, instagram)
VALUES (true, 'Techos Ghana', 'Engineering Ghana''s digital future.', '+233 507194960', '0507194960', 'techosghana@gmail.com', ' Western North, Ghana', 'https://x.com/techosghana?', 'https://linkedin.com/company/techosghana', 'https://www.instagram.com/techos_gh_');

INSERT INTO public.services (slug, title, description, icon, features, accent, sort_order) VALUES
('software-development','Software Development','Custom enterprise software engineered for scale, security, and speed.','Code2',ARRAY['Custom platforms','API & microservices','System integration'],'blue',1),
('website-development','Website Development','Fast, beautiful websites that convert visitors into customers.','Globe',ARRAY['Responsive design','CMS integration','E-commerce ready'],'red',2),
('it-consulting','IT Consulting','Strategic technology guidance to align your IT with your business goals.','Lightbulb',ARRAY['Digital strategy','Process automation','Tech audits'],'red',3),
('digital-marketing','Digital Marketing','Data-driven SEO, social, and paid campaigns that grow your brand.','Megaphone',ARRAY['SEO & content','Social media','Paid ads'],'blue',4),
('tech-training','Tech Training','Hands-on training programs for teams, students, and aspiring developers.','GraduationCap',ARRAY['Bootcamps','Corporate training','Certifications'],'red',5),
('school-management-system','School Management System','End-to-end platform for admissions, students, staff, fees, results, and parent portals.','GraduationCap',ARRAY['Student & staff records','Fees & results','Parent portal'],'blue',6),
('sms-bulk','SMS Bulk','Send promotional, transactional, and notification messages to thousands instantly.','MessageSquare',ARRAY['Bulk messaging','Contact groups','Delivery reports'],'red',7),
('church-management-system','Church Management System','Tools for membership, attendance, giving, events, and communications.','Church',ARRAY['Members & groups','Giving & pledges','Events & SMS'],'blue',8),
('hostel-management-system','Hostel Management System','Streamline room allocation, residents, payments, and visitor tracking for hostels.','BedDouble',ARRAY['Room allocation','Payments','Visitor logs'],'red',9),
('business-management-system','Business Management System','All-in-one ERP for sales, inventory, invoicing, HR, and reporting.','Briefcase',ARRAY['Sales & inventory','Invoicing & HR','Reports & analytics'],'blue',10),
('it-equipment','IT Equipment','Laptops, desktops, servers, printers, networking gear, and accessories for homes, schools, and offices.','Cpu',ARRAY['Sales & supply','Installation & setup','Repairs & maintenance'],'red',11);

INSERT INTO public.products (slug, title, description, icon, features, accent, category, sort_order) VALUES
('techos-food','Techos Food','A food delivery app that connects hungry customers with their favorite restaurants and vendors across Ghana  order, pay, and track deliveries in real time.','Smartphone',ARRAY['Browse & order meals','Secure in-app payments','Live delivery tracking'],'blue','App',1),
('techos-ride','Techos Ride','A modern ride-hailing app for safe, reliable, and affordable transport across Ghana  book a ride in seconds, track your driver, and pay cashless.','Car',ARRAY['On-demand ride booking','Driver & trip tracking','Cashless payments'],'red','App',2),
('dencare-recycle','DencareRecycle','A clean, responsive website for a recycling and environmental care initiative  built to educate visitors, showcase services, and drive community engagement.','Globe',ARRAY['Responsive landing pages','Service showcase','Contact & inquiry forms'],'red','Website',3),
('labito-pest-control','Labito Pest Control Services','A professional business website for pest control services  designed to build trust, explain treatments, and make booking inspections effortless.','Globe',ARRAY['Service detail pages','Quote request flow','Mobile-friendly design'],'blue','Website',4);

INSERT INTO public.testimonials (name, role, company, quote, initials, sort_order) VALUES
('Kwame Mensah','CTO','PesaPay Ltd','Techos Ghana delivered our fintech app three weeks ahead of schedule. Their engineers think like product owners, not just coders.','KM',1),
('Akosua Boateng','Founder','Kente Boutique','Our online sales tripled within four months of launching the new storefront. They genuinely understand Ghanaian customers.','AB',2),
('Dr. Yaw Owusu','Director of IT','SecureBank GH','Their IT consulting transformed how we operate. Processes that took days now take hours, and our team is more productive than ever.','YO',3),
('Ama Sarpong','Marketing Lead','Adwoa Media','From strategy to execution, the team is razor sharp. Our client retention has never been stronger.','AS',4);