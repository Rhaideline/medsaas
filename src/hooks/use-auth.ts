'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { User } from '@supabase/supabase-js'
import type { Profile, ClinicMember, Clinic } from '@/types/database'

interface AuthState {
  user: User | null
  profile: Profile | null
  membership: ClinicMember | null
  clinic: Clinic | null
  loading: boolean
}

export function useAuth() {
  const [state, setState] = useState<AuthState>({
    user: null,
    profile: null,
    membership: null,
    clinic: null,
    loading: true,
  })

  const supabase = createClient()

  useEffect(() => {
    async function loadUser() {
      try {
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
          setState({ user: null, profile: null, membership: null, clinic: null, loading: false })
          return
        }

        // Load profile
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single()

        // Load clinic membership
        const { data: membership } = await supabase
          .from('clinic_members')
          .select('*')
          .eq('user_id', user.id)
          .eq('is_active', true)
          .single()

        let clinic: Clinic | null = null
        if (membership) {
          const { data } = await supabase
            .from('clinics')
            .select('*')
            .eq('id', membership.clinic_id)
            .single()
          clinic = data
        }

        setState({
          user,
          profile: profile as Profile | null,
          membership: membership as ClinicMember | null,
          clinic: clinic as Clinic | null,
          loading: false,
        })
      } catch {
        setState({ user: null, profile: null, membership: null, clinic: null, loading: false })
      }
    }

    loadUser()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => {
      loadUser()
    })

    return () => subscription.unsubscribe()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return state
}
