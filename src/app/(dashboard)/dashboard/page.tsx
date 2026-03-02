'use client'

import { useAuth } from '@/hooks/use-auth'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar, Users, Clock, TrendingUp } from 'lucide-react'

const stats = [
  {
    title: 'Consultas Hoje',
    value: '0',
    description: 'Nenhuma agendada',
    icon: Calendar,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  {
    title: 'Pacientes',
    value: '0',
    description: 'Total cadastrados',
    icon: Users,
    color: 'text-accent',
    bgColor: 'bg-accent/10',
  },
  {
    title: 'Proxima Consulta',
    value: '--:--',
    description: 'Sem agendamento',
    icon: Clock,
    color: 'text-chart-2',
    bgColor: 'bg-chart-2/10',
  },
  {
    title: 'Receita do Mes',
    value: 'R$ 0',
    description: 'Nenhuma receita',
    icon: TrendingUp,
    color: 'text-chart-1',
    bgColor: 'bg-chart-1/10',
  },
]

export default function DashboardPage() {
  const { profile, clinic, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse text-muted-foreground">Carregando...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold">
          Bem-vindo, {profile?.full_name?.split(' ')[0] || 'Doutor'}!
        </h1>
        <p className="text-muted-foreground">
          Aqui esta o resumo da sua clinica hoje.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="cursor-pointer hover:border-primary/50 transition-colors">
          <CardContent className="pt-6 text-center">
            <Calendar className="h-10 w-10 text-primary mx-auto mb-3" />
            <h3 className="font-semibold">Agendar Consulta</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Crie um novo agendamento
            </p>
          </CardContent>
        </Card>
        <Card className="cursor-pointer hover:border-primary/50 transition-colors">
          <CardContent className="pt-6 text-center">
            <Users className="h-10 w-10 text-accent mx-auto mb-3" />
            <h3 className="font-semibold">Novo Paciente</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Cadastre um paciente
            </p>
          </CardContent>
        </Card>
        <Card className="cursor-pointer hover:border-primary/50 transition-colors">
          <CardContent className="pt-6 text-center">
            <TrendingUp className="h-10 w-10 text-chart-1 mx-auto mb-3" />
            <h3 className="font-semibold">Ver Relatorios</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Acompanhe as metricas
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
