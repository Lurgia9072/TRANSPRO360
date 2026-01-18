import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Building, Calendar, FileText, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const reportTypes = [
  {
    icon: Building,
    title: 'Servicios por Proveedor',
    description: 'Analiza el rendimiento y volumen de servicios por cada proveedor.',
    href: '#',
  },
  {
    icon: FileText,
    title: 'Servicios por Proyecto',
    description: 'Filtra y visualiza los servicios asociados a un proyecto o faena específica.',
     href: '#',
  },
  {
    icon: Calendar,
    title: 'Historial Mensual',
    description: 'Revisa el historial completo de servicios completados en un rango de fechas.',
    href: '#',
  },
];

export default function ReportsPage() {
  return (
    <>
      <PageHeader title="Reportes" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reportTypes.map((report) => (
          <Card key={report.title} className="flex flex-col">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-md">
                   <report.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>{report.title}</CardTitle>
              </div>
              <CardDescription className="pt-4">{report.description}</CardDescription>
            </CardHeader>
            <div className="flex-grow"/>
            <div className="p-6 pt-0">
               <Button asChild variant="outline">
                <Link href={report.href}>
                    Generar Reporte <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
               </Button>
            </div>
          </Card>
        ))}
      </div>
       <p className="text-center text-sm text-muted-foreground mt-8">
        “Información centralizada para el control y toma de decisiones”
      </p>
    </>
  );
}
