

-- Location: supabase/migrations/20250106142513_ai_karangue_event_management.sql
-- Schema Analysis: Fresh project - no existing schema
-- Integration Type: Complete event management system
-- Module: AI-KARANGUÉ Launch Event Management (Media Registration + Event Registration)

-- 1. Custom Types - Following snake_case convention
CREATE TYPE public.user_role AS ENUM ('admin', 'media', 'attendee');
CREATE TYPE public.registration_status AS ENUM ('pending', 'approved', 'rejected', 'cancelled');
CREATE TYPE public.media_type AS ENUM ('newspaper', 'television', 'radio', 'online', 'blog', 'podcast', 'freelance', 'other');
CREATE TYPE public.coverage_type AS ENUM ('event_coverage', 'interviews', 'tech_story', 'african_innovation', 'startup_journey', 'live_coverage', 'post_event');
CREATE TYPE public.organization_type AS ENUM ('startup', 'corporation', 'media', 'government', 'ngo', 'academic', 'student', 'individual', 'other');
CREATE TYPE public.seating_preference AS ENUM ('front_row', 'networking_zone', 'quiet_area', 'accessibility_area', 'no_preference');
CREATE TYPE public.dietary_restriction AS ENUM ('none', 'vegetarian', 'vegan', 'halal', 'kosher', 'gluten_free', 'nut_allergy', 'other');

-- 2. Core Tables - Critical intermediary table first
CREATE TABLE public.user_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    role public.user_role DEFAULT 'attendee'::public.user_role,
    phone TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 3. Event Registration Table
CREATE TABLE public.event_registrations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    
    -- Personal Information
    title TEXT,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    profession TEXT,
    organization TEXT,
    organization_type public.organization_type,
    website TEXT,
    
    -- Seating Preferences  
    seat_preference public.seating_preference DEFAULT 'no_preference'::public.seating_preference,
    networking_interests TEXT[],
    
    -- Additional Information
    dietary_restrictions public.dietary_restriction DEFAULT 'none'::public.dietary_restriction,
    dietary_other TEXT,
    accessibility_needs TEXT[],
    accessibility_other TEXT,
    transport_mode TEXT,
    special_requests TEXT,
    marketing_consent BOOLEAN DEFAULT false,
    media_consent BOOLEAN DEFAULT false,
    
    -- Registration Management
    registration_status public.registration_status DEFAULT 'pending'::public.registration_status,
    registration_code TEXT UNIQUE,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 4. Media Registration Table
CREATE TABLE public.media_registrations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    
    -- Media Information
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    organization TEXT NOT NULL,
    position TEXT NOT NULL,
    media_type public.media_type NOT NULL,
    coverage public.coverage_type NOT NULL,
    special_requests TEXT,
    
    -- Registration Management
    registration_status public.registration_status DEFAULT 'pending'::public.registration_status,
    registration_code TEXT UNIQUE,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 5. Essential Indexes - Following existing patterns
CREATE INDEX idx_user_profiles_email ON public.user_profiles(email);
CREATE INDEX idx_user_profiles_role ON public.user_profiles(role);
CREATE INDEX idx_event_registrations_user_id ON public.event_registrations(user_id);
CREATE INDEX idx_event_registrations_status ON public.event_registrations(registration_status);
CREATE INDEX idx_event_registrations_code ON public.event_registrations(registration_code);
CREATE INDEX idx_media_registrations_user_id ON public.media_registrations(user_id);
CREATE INDEX idx_media_registrations_status ON public.media_registrations(registration_status);
CREATE INDEX idx_media_registrations_code ON public.media_registrations(registration_code);

-- 6. Functions - MUST BE BEFORE RLS POLICIES
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO public.user_profiles (id, email, full_name, role)
  VALUES (
    NEW.id, 
    NEW.email, 
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    COALESCE((NEW.raw_user_meta_data->>'role')::public.user_role, 'attendee'::public.user_role)
  );
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.generate_registration_code()
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN 'AK-2025-' || upper(substring(gen_random_uuid()::text from 1 for 8));
END;
$$;

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$;

-- 7. Enable RLS
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.event_registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_registrations ENABLE ROW LEVEL SECURITY;

-- 8. RLS Policies - Using Pattern 1 for user_profiles, Pattern 2 for others

-- Pattern 1: Core user table (user_profiles) - Simple only, no functions
CREATE POLICY "users_manage_own_user_profiles"
ON public.user_profiles
FOR ALL
TO authenticated
USING (id = auth.uid())
WITH CHECK (id = auth.uid());

-- Pattern 2: Simple user ownership for registrations  
CREATE POLICY "users_manage_own_event_registrations"
ON public.event_registrations
FOR ALL
TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

CREATE POLICY "users_manage_own_media_registrations"
ON public.media_registrations
FOR ALL
TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

-- Admin access for management (using auth metadata - safe for all tables)
CREATE OR REPLACE FUNCTION public.is_admin_from_auth()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
SELECT EXISTS (
    SELECT 1 FROM auth.users au
    WHERE au.id = auth.uid() 
    AND (au.raw_user_meta_data->>'role' = 'admin' 
         OR au.raw_app_meta_data->>'role' = 'admin')
)
$$;

CREATE POLICY "admin_full_access_user_profiles"
ON public.user_profiles
FOR ALL
TO authenticated
USING (public.is_admin_from_auth())
WITH CHECK (public.is_admin_from_auth());

CREATE POLICY "admin_full_access_event_registrations"
ON public.event_registrations
FOR ALL
TO authenticated
USING (public.is_admin_from_auth())
WITH CHECK (public.is_admin_from_auth());

CREATE POLICY "admin_full_access_media_registrations"
ON public.media_registrations
FOR ALL
TO authenticated
USING (public.is_admin_from_auth())
WITH CHECK (public.is_admin_from_auth());

-- 9. Triggers
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

CREATE TRIGGER set_user_profiles_updated_at
  BEFORE UPDATE ON public.user_profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER set_event_registrations_updated_at
  BEFORE UPDATE ON public.event_registrations
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER set_media_registrations_updated_at
  BEFORE UPDATE ON public.media_registrations
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- 10. Set registration codes on insert
CREATE OR REPLACE FUNCTION public.set_event_registration_code()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  IF NEW.registration_code IS NULL THEN
    NEW.registration_code = 'EVENT-' || upper(substring(gen_random_uuid()::text from 1 for 8));
  END IF;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.set_media_registration_code()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  IF NEW.registration_code IS NULL THEN
    NEW.registration_code = 'MEDIA-' || upper(substring(gen_random_uuid()::text from 1 for 8));
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER set_event_registration_code_trigger
  BEFORE INSERT ON public.event_registrations
  FOR EACH ROW EXECUTE FUNCTION public.set_event_registration_code();

CREATE TRIGGER set_media_registration_code_trigger
  BEFORE INSERT ON public.media_registrations
  FOR EACH ROW EXECUTE FUNCTION public.set_media_registration_code();

-- 11. Mock Data with Complete Auth Structure
DO $$
DECLARE
    admin_uuid UUID := gen_random_uuid();
    media_user_uuid UUID := gen_random_uuid();
    attendee_uuid UUID := gen_random_uuid();
BEGIN
    -- Create complete auth users with all required fields
    INSERT INTO auth.users (
        id, instance_id, aud, role, email, encrypted_password, email_confirmed_at,
        created_at, updated_at, raw_user_meta_data, raw_app_meta_data,
        is_sso_user, is_anonymous, confirmation_token, confirmation_sent_at,
        recovery_token, recovery_sent_at, email_change_token_new, email_change,
        email_change_sent_at, email_change_token_current, email_change_confirm_status,
        reauthentication_token, reauthentication_sent_at, phone, phone_change,
        phone_change_token, phone_change_sent_at
    ) VALUES
        (admin_uuid, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'admin@ai-karangue.sn', crypt('admin123', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Admin User", "role": "admin"}'::jsonb, '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null),
        (media_user_uuid, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'journalist@example.com', crypt('media123', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Marie Diop", "role": "media"}'::jsonb, '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null),
        (attendee_uuid, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'attendee@example.com', crypt('attendee123', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Amadou Ba", "role": "attendee"}'::jsonb, '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null);

    -- Create sample event registrations
    INSERT INTO public.event_registrations (
        user_id, title, first_name, last_name, email, phone, profession, 
        organization, organization_type, seat_preference, dietary_restrictions
    ) VALUES
        (attendee_uuid, 'M.', 'Amadou', 'Ba', 'attendee@example.com', '+221 77 123 45 67', 
         'Software Engineer', 'Tech Senegal', 'startup', 'networking_zone', 'none'),
        (admin_uuid, 'Mme', 'Admin', 'User', 'admin@ai-karangue.sn', '+221 77 987 65 43',
         'Event Director', 'AI-KARANGUÉ', 'startup', 'front_row', 'vegetarian');

    -- Create sample media registrations  
    INSERT INTO public.media_registrations (
        user_id, full_name, email, phone, organization, position, media_type, coverage
    ) VALUES
        (media_user_uuid, 'Marie Diop', 'journalist@example.com', '+221 77 555 12 34',
         'Le Soleil Digital', 'Tech Reporter', 'online', 'tech_story');

EXCEPTION
    WHEN foreign_key_violation THEN
        RAISE NOTICE 'Foreign key error during mock data creation: %', SQLERRM;
    WHEN unique_violation THEN
        RAISE NOTICE 'Unique constraint error during mock data creation: %', SQLERRM;
    WHEN OTHERS THEN
        RAISE NOTICE 'Unexpected error during mock data creation: %', SQLERRM;
END $$;