'use client';
import Link from 'next/link';
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  ClipboardList,
  Truck,
  Users,
} from 'lucide-react';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  trucks,
  drivers,
  services,
  monthlyServicesData,
} from '@/lib/placeholder-data';
import { PageHeader } from '@/components/page-header';

const activeTrucks = trucks.filter((t) => t.status === 'Operativo').length;
const registeredDrivers = drivers.length;
const ongoingServices = services.filter((s) => s.status === 'En curso').length;

export default function Dashboard() {
  return (
    <>
      <PageHeader title="Dashboard">
        <Button asChild>
          <Link href="/servicios">Registrar Servicio</Link>
        </Button>
      </PageHeader>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Camionetas Activas
            </CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeTrucks}</div>
            <p className="text-xs text-muted-foreground">
              de {trucks.length} vehículos en flota
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Conductores Registrados
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{registeredDrivers}</div>
            <p className="text-xs text-muted-foreground">
              {drivers.filter(d => d.status === 'Activo').length} disponibles
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Servicios en Curso
            </CardTitle>
            <ClipboardList className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{ongoingServices}</div>
            <p className="text-xs text-muted-foreground">
              {services.filter(s => s.status === 'Programado').length} programados
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Alertas Pendientes
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">
              Mantenimientos vencidos
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Servicios del Mes</CardTitle>
            <CardDescription>
              Resumen de servicios completados mensualmente.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={monthlyServicesData}>
                <XAxis
                  dataKey="month"
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value}`}
                />
                <Bar
                  dataKey="services"
                  fill="hsl(var(--primary))"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center">
             <div className="grid gap-2">
                <CardTitle>Actividad Reciente</CardTitle>
                <CardDescription>
                  Últimos servicios registrados en la plataforma.
                </CardDescription>
             </div>
             <Button asChild size="sm" className="ml-auto gap-1">
                <Link href="/servicios">
                    Ver Todos
                    <ArrowUpRight className="h-4 w-4" />
                </Link>
             </Button>
          </CardHeader>
          <CardContent className="grid gap-8">
            {services.slice(0, 4).map(service => (
                <div key={service.id} className="flex items-center gap-4">
                    <div className="grid gap-1">
                        <p className="text-sm font-medium leading-none">{service.project}</p>
                        <p className="text-sm text-muted-foreground">{service.origin} → {service.destination}</p>
                    </div>
                    <div className="ml-auto font-medium">
                        <Badge variant={
                            service.status === 'Finalizado' ? 'secondary' : service.status === 'En curso' ? 'default' : 'outline'
                        }>{service.status}</Badge>
                    </div>
                </div>
            ))}
          </CardContent>
        </Card>
      </div>
      <p className="text-center text-sm text-muted-foreground mt-4">
        “Información centralizada para el control y toma de decisiones”
      </p>
    </>
  );
}
