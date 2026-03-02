export type UserRole = 'super_admin' | 'clinic_admin' | 'doctor' | 'receptionist' | 'patient'

export interface Clinic {
  id: string
  name: string
  cnpj: string | null
  phone: string | null
  email: string | null
  address: string | null
  city: string | null
  state: string | null
  zip_code: string | null
  logo_url: string | null
  plan_tier: string
  settings: Record<string, unknown>
  lgpd_dpo_contact: string | null
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Profile {
  id: string
  full_name: string | null
  email: string
  avatar_url: string | null
  phone: string | null
  created_at: string
  updated_at: string
}

export interface ClinicMember {
  id: string
  clinic_id: string
  user_id: string
  role: string
  specialties: string[]
  crm_number: string | null
  crm_state: string | null
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Patient {
  id: string
  clinic_id: string
  full_name: string
  cpf_encrypted: string | null
  birth_date: string | null
  gender: string | null
  phone: string | null
  email: string | null
  health_insurance_id: string | null
  address: string | null
  city: string | null
  state: string | null
  zip_code: string | null
  notes: string | null
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Appointment {
  id: string
  clinic_id: string
  patient_id: string
  doctor_id: string
  datetime: string
  duration_min: number
  status: string
  type: string
  notes: string | null
  room_url: string | null
  created_at: string
  updated_at: string
}

export interface DoctorSchedule {
  id: string
  clinic_id: string
  doctor_id: string
  day_of_week: number
  start_time: string
  end_time: string
  slot_duration_min: number
  is_active: boolean
}

export interface HealthRecord {
  id: string
  clinic_id: string
  patient_id: string
  doctor_id: string
  appointment_id: string | null
  chief_complaint: string | null
  anamnesis: string | null
  physical_exam: string | null
  hypothesis_cid10: string[]
  diagnosis_cid10: string[]
  plan: string | null
  notes: string | null
  is_signed: boolean
  signed_at: string | null
  created_at: string
  updated_at: string
}

export interface AuditLog {
  id: string
  clinic_id: string | null
  user_id: string | null
  action: string
  table_name: string
  record_id: string | null
  old_data: Record<string, unknown> | null
  new_data: Record<string, unknown> | null
  ip_address: string | null
  user_agent: string | null
  created_at: string
}

// Supabase Database types - matches generated format
export interface Database {
  public: {
    Tables: {
      clinics: {
        Row: Clinic
        Insert: {
          id?: string
          name: string
          cnpj?: string | null
          phone?: string | null
          email?: string | null
          address?: string | null
          city?: string | null
          state?: string | null
          zip_code?: string | null
          logo_url?: string | null
          plan_tier?: string
          settings?: Record<string, unknown>
          lgpd_dpo_contact?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          cnpj?: string | null
          phone?: string | null
          email?: string | null
          address?: string | null
          city?: string | null
          state?: string | null
          zip_code?: string | null
          logo_url?: string | null
          plan_tier?: string
          settings?: Record<string, unknown>
          lgpd_dpo_contact?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: Profile
        Insert: {
          id: string
          full_name?: string | null
          email: string
          avatar_url?: string | null
          phone?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          full_name?: string | null
          email?: string
          avatar_url?: string | null
          phone?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      clinic_members: {
        Row: ClinicMember
        Insert: {
          id?: string
          clinic_id: string
          user_id: string
          role?: string
          specialties?: string[]
          crm_number?: string | null
          crm_state?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          clinic_id?: string
          user_id?: string
          role?: string
          specialties?: string[]
          crm_number?: string | null
          crm_state?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      patients: {
        Row: Patient
        Insert: {
          id?: string
          clinic_id: string
          full_name: string
          cpf_encrypted?: string | null
          birth_date?: string | null
          gender?: string | null
          phone?: string | null
          email?: string | null
          health_insurance_id?: string | null
          address?: string | null
          city?: string | null
          state?: string | null
          zip_code?: string | null
          notes?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          clinic_id?: string
          full_name?: string
          cpf_encrypted?: string | null
          birth_date?: string | null
          gender?: string | null
          phone?: string | null
          email?: string | null
          health_insurance_id?: string | null
          address?: string | null
          city?: string | null
          state?: string | null
          zip_code?: string | null
          notes?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      appointments: {
        Row: Appointment
        Insert: {
          id?: string
          clinic_id: string
          patient_id: string
          doctor_id: string
          datetime: string
          duration_min?: number
          status?: string
          type?: string
          notes?: string | null
          room_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          clinic_id?: string
          patient_id?: string
          doctor_id?: string
          datetime?: string
          duration_min?: number
          status?: string
          type?: string
          notes?: string | null
          room_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      doctor_schedules: {
        Row: DoctorSchedule
        Insert: {
          id?: string
          clinic_id: string
          doctor_id: string
          day_of_week: number
          start_time: string
          end_time: string
          slot_duration_min?: number
          is_active?: boolean
        }
        Update: {
          id?: string
          clinic_id?: string
          doctor_id?: string
          day_of_week?: number
          start_time?: string
          end_time?: string
          slot_duration_min?: number
          is_active?: boolean
        }
        Relationships: []
      }
      health_records: {
        Row: HealthRecord
        Insert: {
          id?: string
          clinic_id: string
          patient_id: string
          doctor_id: string
          appointment_id?: string | null
          chief_complaint?: string | null
          anamnesis?: string | null
          physical_exam?: string | null
          hypothesis_cid10?: string[]
          diagnosis_cid10?: string[]
          plan?: string | null
          notes?: string | null
          is_signed?: boolean
          signed_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          clinic_id?: string
          patient_id?: string
          doctor_id?: string
          appointment_id?: string | null
          chief_complaint?: string | null
          anamnesis?: string | null
          physical_exam?: string | null
          hypothesis_cid10?: string[]
          diagnosis_cid10?: string[]
          plan?: string | null
          notes?: string | null
          is_signed?: boolean
          signed_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      audit_logs: {
        Row: AuditLog
        Insert: {
          id?: string
          clinic_id?: string | null
          user_id?: string | null
          action: string
          table_name: string
          record_id?: string | null
          old_data?: Record<string, unknown> | null
          new_data?: Record<string, unknown> | null
          ip_address?: string | null
          user_agent?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          clinic_id?: string | null
          user_id?: string | null
          action?: string
          table_name?: string
          record_id?: string | null
          old_data?: Record<string, unknown> | null
          new_data?: Record<string, unknown> | null
          ip_address?: string | null
          user_agent?: string | null
          created_at?: string
        }
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: {
      get_user_clinic_id: {
        Args: Record<string, never>
        Returns: string
      }
      get_user_role: {
        Args: Record<string, never>
        Returns: string
      }
    }
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}
