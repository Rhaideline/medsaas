-- ============================================
-- MedSaaS - Schema Inicial
-- Fase 1: Clinicas, Profiles, Membros
-- LGPD compliant com RLS
-- ============================================

-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================
-- TABELA: clinics
-- ============================================
CREATE TABLE public.clinics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  cnpj TEXT UNIQUE,
  phone TEXT,
  email TEXT,
  address TEXT,
  city TEXT,
  state TEXT CHECK (state IS NULL OR length(state) = 2),
  zip_code TEXT,
  logo_url TEXT,
  plan_tier TEXT NOT NULL DEFAULT 'free' CHECK (plan_tier IN ('free', 'starter', 'professional', 'enterprise')),
  settings JSONB NOT NULL DEFAULT '{}',
  lgpd_dpo_contact TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================
-- TABELA: profiles (extends auth.users)
-- ============================================
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  email TEXT NOT NULL,
  avatar_url TEXT,
  phone TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================
-- TABELA: clinic_members (junction table)
-- ============================================
CREATE TABLE public.clinic_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  clinic_id UUID NOT NULL REFERENCES public.clinics(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'doctor' CHECK (role IN ('super_admin', 'clinic_admin', 'doctor', 'receptionist', 'patient')),
  specialties TEXT[] DEFAULT '{}',
  crm_number TEXT,
  crm_state TEXT CHECK (crm_state IS NULL OR length(crm_state) = 2),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(clinic_id, user_id)
);

-- ============================================
-- TABELA: patients
-- ============================================
CREATE TABLE public.patients (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  clinic_id UUID NOT NULL REFERENCES public.clinics(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  cpf_encrypted BYTEA,
  birth_date DATE,
  gender TEXT CHECK (gender IS NULL OR gender IN ('M', 'F', 'O')),
  phone TEXT,
  email TEXT,
  health_insurance_id UUID,
  address TEXT,
  city TEXT,
  state TEXT CHECK (state IS NULL OR length(state) = 2),
  zip_code TEXT,
  notes TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================
-- TABELA: audit_logs (APPEND ONLY - LGPD)
-- ============================================
CREATE TABLE public.audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  clinic_id UUID REFERENCES public.clinics(id),
  user_id UUID REFERENCES auth.users(id),
  action TEXT NOT NULL CHECK (action IN ('create', 'read', 'update', 'delete', 'export')),
  table_name TEXT NOT NULL,
  record_id UUID,
  old_data JSONB,
  new_data JSONB,
  ip_address INET,
  user_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================
-- FUNCOES HELPER para RLS
-- ============================================

-- Retorna o clinic_id do usuario atual
CREATE OR REPLACE FUNCTION public.get_user_clinic_id()
RETURNS UUID AS $$
  SELECT clinic_id FROM public.clinic_members
  WHERE user_id = auth.uid() AND is_active = true
  LIMIT 1;
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Retorna o role do usuario na clinica
CREATE OR REPLACE FUNCTION public.get_user_role()
RETURNS TEXT AS $$
  SELECT role FROM public.clinic_members
  WHERE user_id = auth.uid()
    AND clinic_id = public.get_user_clinic_id()
    AND is_active = true
  LIMIT 1;
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

-- Habilitar RLS em todas as tabelas
ALTER TABLE public.clinics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clinic_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- PROFILES: usuario ve apenas seu proprio perfil
CREATE POLICY "profiles_select_own" ON public.profiles
  FOR SELECT USING (id = auth.uid());

CREATE POLICY "profiles_update_own" ON public.profiles
  FOR UPDATE USING (id = auth.uid());

-- CLINICS: membros ativos veem sua clinica
CREATE POLICY "clinics_select_members" ON public.clinics
  FOR SELECT USING (
    id IN (SELECT clinic_id FROM public.clinic_members WHERE user_id = auth.uid() AND is_active = true)
  );

CREATE POLICY "clinics_update_admin" ON public.clinics
  FOR UPDATE USING (
    id = public.get_user_clinic_id()
    AND public.get_user_role() IN ('clinic_admin', 'super_admin')
  );

CREATE POLICY "clinics_insert_any" ON public.clinics
  FOR INSERT WITH CHECK (true);

-- CLINIC_MEMBERS: isolamento por clinica
CREATE POLICY "clinic_members_select" ON public.clinic_members
  FOR SELECT USING (clinic_id = public.get_user_clinic_id());

CREATE POLICY "clinic_members_insert_admin" ON public.clinic_members
  FOR INSERT WITH CHECK (
    clinic_id = public.get_user_clinic_id()
    AND public.get_user_role() IN ('clinic_admin', 'super_admin')
  );

CREATE POLICY "clinic_members_update_admin" ON public.clinic_members
  FOR UPDATE USING (
    clinic_id = public.get_user_clinic_id()
    AND public.get_user_role() IN ('clinic_admin', 'super_admin')
  );

-- Allow first member insert (clinic creation)
CREATE POLICY "clinic_members_insert_self" ON public.clinic_members
  FOR INSERT WITH CHECK (
    user_id = auth.uid()
    AND NOT EXISTS (
      SELECT 1 FROM public.clinic_members WHERE user_id = auth.uid()
    )
  );

-- PATIENTS: isolamento por clinica
CREATE POLICY "patients_select" ON public.patients
  FOR SELECT USING (clinic_id = public.get_user_clinic_id());

CREATE POLICY "patients_insert" ON public.patients
  FOR INSERT WITH CHECK (clinic_id = public.get_user_clinic_id());

CREATE POLICY "patients_update" ON public.patients
  FOR UPDATE USING (clinic_id = public.get_user_clinic_id());

-- AUDIT_LOGS: apenas INSERT (imutavel - LGPD)
CREATE POLICY "audit_logs_insert" ON public.audit_logs
  FOR INSERT WITH CHECK (true);

CREATE POLICY "audit_logs_select_admin" ON public.audit_logs
  FOR SELECT USING (
    clinic_id = public.get_user_clinic_id()
    AND public.get_user_role() IN ('clinic_admin', 'super_admin')
  );

-- ============================================
-- TRIGGERS: updated_at automatico
-- ============================================
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_updated_at_clinics
  BEFORE UPDATE ON public.clinics
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at_profiles
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at_clinic_members
  BEFORE UPDATE ON public.clinic_members
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at_patients
  BEFORE UPDATE ON public.patients
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================
-- TRIGGER: criar profile automatico no signup
-- ============================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', '')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- TRIGGER: audit log automatico para patients
-- ============================================
CREATE OR REPLACE FUNCTION public.audit_patient_changes()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    INSERT INTO public.audit_logs (clinic_id, user_id, action, table_name, record_id, new_data)
    VALUES (NEW.clinic_id, auth.uid(), 'create', 'patients', NEW.id, to_jsonb(NEW));
  ELSIF TG_OP = 'UPDATE' THEN
    INSERT INTO public.audit_logs (clinic_id, user_id, action, table_name, record_id, old_data, new_data)
    VALUES (NEW.clinic_id, auth.uid(), 'update', 'patients', NEW.id, to_jsonb(OLD), to_jsonb(NEW));
  ELSIF TG_OP = 'DELETE' THEN
    INSERT INTO public.audit_logs (clinic_id, user_id, action, table_name, record_id, old_data)
    VALUES (OLD.clinic_id, auth.uid(), 'delete', 'patients', OLD.id, to_jsonb(OLD));
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER audit_patients
  AFTER INSERT OR UPDATE OR DELETE ON public.patients
  FOR EACH ROW EXECUTE FUNCTION public.audit_patient_changes();

-- ============================================
-- INDEXES para performance
-- ============================================
CREATE INDEX idx_clinic_members_user ON public.clinic_members(user_id);
CREATE INDEX idx_clinic_members_clinic ON public.clinic_members(clinic_id);
CREATE INDEX idx_patients_clinic ON public.patients(clinic_id);
CREATE INDEX idx_patients_name ON public.patients(clinic_id, full_name);
CREATE INDEX idx_audit_logs_clinic ON public.audit_logs(clinic_id, created_at DESC);
