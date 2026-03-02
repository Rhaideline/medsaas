'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Calendar, Plus } from 'lucide-react'

export default function AgendaPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Agenda</h1>
          <p className="text-muted-foreground">
            Gerencie seus agendamentos e consultas.
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Nova Consulta
        </Button>
      </div>

      <Card>
        <CardContent className="py-16 text-center">
          <Calendar className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-muted-foreground">
            Agenda sera implementada na Fase 2
          </h3>
          <p className="text-sm text-muted-foreground mt-2">
            Calendario com visualizacao diaria, semanal e mensal.
            Grade de horarios por medico. Agendamento online para pacientes.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
