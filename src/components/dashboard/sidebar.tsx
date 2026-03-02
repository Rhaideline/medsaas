'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import {
  Stethoscope,
  LayoutDashboard,
  Calendar,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
  FileText,
  DollarSign,
  Video,
  BarChart3,
} from 'lucide-react'

const navigation = [
  {
    label: 'Principal',
    items: [
      { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
      { name: 'Agenda', href: '/agenda', icon: Calendar },
      { name: 'Pacientes', href: '/pacientes', icon: Users },
    ],
  },
  {
    label: 'Clinico',
    items: [
      { name: 'Prontuarios', href: '/prontuarios', icon: FileText },
      { name: 'Telemedicina', href: '/telemedicina', icon: Video },
    ],
  },
  {
    label: 'Gestao',
    items: [
      { name: 'Financeiro', href: '/financeiro', icon: DollarSign },
      { name: 'Relatorios', href: '/relatorios', icon: BarChart3 },
      { name: 'Configuracoes', href: '/configuracoes', icon: Settings },
    ],
  },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()

  return (
    <aside
      className={cn(
        'h-screen bg-sidebar text-sidebar-foreground border-r border-sidebar-border flex flex-col transition-all duration-300',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center gap-3 px-4 border-b border-sidebar-border">
        <Stethoscope className="h-8 w-8 text-sidebar-primary shrink-0" />
        {!collapsed && (
          <span className="text-lg font-bold text-sidebar-foreground">MedSaaS</span>
        )}
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 py-4">
        {navigation.map((section) => (
          <div key={section.label} className="mb-4">
            {!collapsed && (
              <p className="px-4 mb-2 text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/50">
                {section.label}
              </p>
            )}
            {collapsed && <Separator className="mx-3 mb-2 bg-sidebar-border" />}
            {section.items.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
              return (
                <Link key={item.href} href={item.href}>
                  <div
                    className={cn(
                      'flex items-center gap-3 mx-2 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                        : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground'
                    )}
                  >
                    <item.icon className="h-5 w-5 shrink-0" />
                    {!collapsed && <span>{item.name}</span>}
                  </div>
                </Link>
              )
            })}
          </div>
        ))}
      </ScrollArea>

      {/* Collapse toggle */}
      <div className="p-3 border-t border-sidebar-border">
        <Button
          variant="ghost"
          size="sm"
          className="w-full text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <>
              <ChevronLeft className="h-4 w-4 mr-2" />
              <span>Recolher</span>
            </>
          )}
        </Button>
      </div>
    </aside>
  )
}
