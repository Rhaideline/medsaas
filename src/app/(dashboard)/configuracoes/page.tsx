'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/hooks/use-auth'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { toast } from 'sonner'
import { Loader2, Building2, User, Shield } from 'lucide-react'

export default function ConfiguracoesPage() {
  const { profile, clinic, membership, loading: authLoading } = useAuth()
  const supabase = createClient()

  // Profile form
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [savingProfile, setSavingProfile] = useState(false)

  // Clinic form
  const [clinicName, setClinicName] = useState('')
  const [clinicCnpj, setClinicCnpj] = useState('')
  const [clinicPhone, setClinicPhone] = useState('')
  const [clinicEmail, setClinicEmail] = useState('')
  const [clinicAddress, setClinicAddress] = useState('')
  const [clinicCity, setClinicCity] = useState('')
  const [clinicState, setClinicState] = useState('')
  const [clinicZipCode, setClinicZipCode] = useState('')
  const [lgpdDpo, setLgpdDpo] = useState('')
  const [savingClinic, setSavingClinic] = useState(false)

  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name || '')
      setPhone(profile.phone || '')
    }
    if (clinic) {
      setClinicName(clinic.name || '')
      setClinicCnpj(clinic.cnpj || '')
      setClinicPhone(clinic.phone || '')
      setClinicEmail(clinic.email || '')
      setClinicAddress(clinic.address || '')
      setClinicCity(clinic.city || '')
      setClinicState(clinic.state || '')
      setClinicZipCode(clinic.zip_code || '')
      setLgpdDpo(clinic.lgpd_dpo_contact || '')
    }
  }, [profile, clinic])

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault()
    setSavingProfile(true)

    const { error } = await supabase
      .from('profiles')
      .update({ full_name: fullName, phone: phone || null })
      .eq('id', profile!.id)

    if (error) {
      toast.error('Erro ao salvar perfil: ' + error.message)
    } else {
      toast.success('Perfil atualizado com sucesso!')
    }
    setSavingProfile(false)
  }

  async function saveClinic(e: React.FormEvent) {
    e.preventDefault()
    setSavingClinic(true)

    const { error } = await supabase
      .from('clinics')
      .update({
        name: clinicName,
        cnpj: clinicCnpj || null,
        phone: clinicPhone || null,
        email: clinicEmail || null,
        address: clinicAddress || null,
        city: clinicCity || null,
        state: clinicState || null,
        zip_code: clinicZipCode || null,
        lgpd_dpo_contact: lgpdDpo || null,
      })
      .eq('id', clinic!.id)

    if (error) {
      toast.error('Erro ao salvar clinica: ' + error.message)
    } else {
      toast.success('Clinica atualizada com sucesso!')
    }
    setSavingClinic(false)
  }

  if (authLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse text-muted-foreground">Carregando...</div>
      </div>
    )
  }

  const isAdmin = membership?.role === 'clinic_admin' || membership?.role === 'super_admin'

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold">Configuracoes</h1>
        <p className="text-muted-foreground">
          Gerencie seu perfil e as configuracoes da clinica.
        </p>
      </div>

      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile" className="gap-2">
            <User className="h-4 w-4" />
            Meu Perfil
          </TabsTrigger>
          {isAdmin && (
            <TabsTrigger value="clinic" className="gap-2">
              <Building2 className="h-4 w-4" />
              Clinica
            </TabsTrigger>
          )}
          {isAdmin && (
            <TabsTrigger value="lgpd" className="gap-2">
              <Shield className="h-4 w-4" />
              LGPD
            </TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="profile" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Meu Perfil</CardTitle>
              <CardDescription>Seus dados pessoais.</CardDescription>
            </CardHeader>
            <form onSubmit={saveProfile}>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Nome Completo</Label>
                  <Input
                    id="fullName"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="profilePhone">Telefone</Label>
                  <Input
                    id="profilePhone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(31) 99999-9999"
                  />
                </div>
                {membership?.crm_number && (
                  <div className="space-y-2">
                    <Label>CRM</Label>
                    <Input value={`${membership.crm_number}/${membership.crm_state || ''}`} disabled />
                  </div>
                )}
                <Button type="submit" disabled={savingProfile}>
                  {savingProfile && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Salvar Perfil
                </Button>
              </CardContent>
            </form>
          </Card>
        </TabsContent>

        {isAdmin && (
          <TabsContent value="clinic" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Dados da Clinica</CardTitle>
                <CardDescription>Informacoes gerais da clinica.</CardDescription>
              </CardHeader>
              <form onSubmit={saveClinic}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="clinicName">Nome da Clinica</Label>
                    <Input
                      id="clinicName"
                      value={clinicName}
                      onChange={(e) => setClinicName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="clinicCnpj">CNPJ</Label>
                      <Input
                        id="clinicCnpj"
                        value={clinicCnpj}
                        onChange={(e) => setClinicCnpj(e.target.value)}
                        placeholder="00.000.000/0000-00"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="clinicPhone">Telefone</Label>
                      <Input
                        id="clinicPhone"
                        value={clinicPhone}
                        onChange={(e) => setClinicPhone(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="clinicEmail">Email</Label>
                    <Input
                      id="clinicEmail"
                      type="email"
                      value={clinicEmail}
                      onChange={(e) => setClinicEmail(e.target.value)}
                    />
                  </div>
                  <Separator />
                  <div className="space-y-2">
                    <Label htmlFor="clinicAddress">Endereco</Label>
                    <Textarea
                      id="clinicAddress"
                      value={clinicAddress}
                      onChange={(e) => setClinicAddress(e.target.value)}
                      rows={2}
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2 col-span-1">
                      <Label htmlFor="clinicCity">Cidade</Label>
                      <Input
                        id="clinicCity"
                        value={clinicCity}
                        onChange={(e) => setClinicCity(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="clinicState">UF</Label>
                      <Input
                        id="clinicState"
                        value={clinicState}
                        onChange={(e) => setClinicState(e.target.value.toUpperCase())}
                        maxLength={2}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="clinicZipCode">CEP</Label>
                      <Input
                        id="clinicZipCode"
                        value={clinicZipCode}
                        onChange={(e) => setClinicZipCode(e.target.value)}
                        placeholder="00000-000"
                      />
                    </div>
                  </div>
                  <Button type="submit" disabled={savingClinic}>
                    {savingClinic && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Salvar Clinica
                  </Button>
                </CardContent>
              </form>
            </Card>
          </TabsContent>
        )}

        {isAdmin && (
          <TabsContent value="lgpd" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Conformidade LGPD</CardTitle>
                <CardDescription>
                  Configuracoes de privacidade e protecao de dados.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="lgpdDpo">Contato do DPO (Encarregado de Dados)</Label>
                  <Input
                    id="lgpdDpo"
                    value={lgpdDpo}
                    onChange={(e) => setLgpdDpo(e.target.value)}
                    placeholder="dpo@clinica.com"
                  />
                  <p className="text-xs text-muted-foreground">
                    Responsavel pelo tratamento de dados pessoais conforme LGPD Art. 41.
                  </p>
                </div>
                <Separator />
                <div className="space-y-3">
                  <h4 className="font-medium">Status de Conformidade</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-chart-1" />
                      RLS ativo em todas as tabelas
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-chart-1" />
                      CPF criptografado (pgcrypto)
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-chart-1" />
                      Audit logs imutaveis (append-only)
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-chart-1" />
                      HTTPS/TLS 1.3
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-chart-4" />
                      Consentimento documentado
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </div>
  )
}
