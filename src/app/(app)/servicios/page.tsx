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
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/page-header';
import { services } from '@/lib/placeholder-data';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

function CreateServiceDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Crear Servicio
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle>Registrar Nuevo Servicio</DialogTitle>
          <DialogDescription>
            Complete los detalles para asignar un nuevo servicio de transporte.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="project" className="text-right">
              Proyecto
            </Label>
            <Input id="project" defaultValue="Mina Antapaccay" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="date" className="text-right">
              Fecha
            </Label>
            <Input id="date" type="date" defaultValue={new Date().toISOString().substring(0, 10)} className="col-span-3" />
          </div>
           <div className="grid grid-cols-2 gap-4">
             <div className="grid gap-2">
                <Label htmlFor="origin">Origen</Label>
                <Input id="origin" placeholder="Campamento" />
             </div>
              <div className="grid gap-2">
                <Label htmlFor="destination">Destino</Label>
                <Input id="destination" placeholder="Frente 1" />
             </div>
           </div>
           <div className="grid grid-cols-2 gap-4">
             <div className="grid gap-2">
                <Label htmlFor="provider">Proveedor</Label>
                <Select>
                    <SelectTrigger>
                        <SelectValue placeholder="Seleccione un proveedor" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="prov1">Transportes Veloz S.A.C.</SelectItem>
                        <SelectItem value="prov2">Logística Rápida EIRL</SelectItem>
                    </SelectContent>
                </Select>
             </div>
              <div className="grid gap-2">
                <Label htmlFor="service-type">Tipo de Servicio</Label>
                <Select>
                    <SelectTrigger>
                        <SelectValue placeholder="Seleccione un tipo" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="personal">Personal</SelectItem>
                        <SelectItem value="carga">Carga</SelectItem>
                    </SelectContent>
                </Select>
             </div>
           </div>
           <div className="grid grid-cols-2 gap-4">
             <div className="grid gap-2">
                <Label htmlFor="truck">Camioneta</Label>
                <Select>
                    <SelectTrigger>
                        <SelectValue placeholder="Asignar camioneta" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="trk1">ABC-123</SelectItem>
                        <SelectItem value="trk2">DEF-456</SelectItem>
                    </SelectContent>
                </Select>
             </div>
              <div className="grid gap-2">
                <Label htmlFor="driver">Conductor</Label>
                <Select>
                    <SelectTrigger>
                        <SelectValue placeholder="Asignar conductor" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="drv1">Pedro Martinez</SelectItem>
                        <SelectItem value="drv2">Luis Gonzales</SelectItem>
                    </SelectContent>
                </Select>
             </div>
           </div>
          <div className="grid gap-2">
            <Label htmlFor="observations">Observaciones</Label>
            <Textarea id="observations" placeholder="Cualquier detalle adicional del servicio." />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">Guardar Servicio</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

const ServiceTable = ({ status }: { status: 'Programado' | 'En curso' | 'Finalizado' }) => {
  const filteredServices = services.filter((s) => s.status === status);
  return (
    <Card>
      <CardContent className="pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Proyecto</TableHead>
              <TableHead>Ruta</TableHead>
              <TableHead className="hidden md:table-cell">Fecha</TableHead>
              <TableHead className="hidden md:table-cell">Conductor</TableHead>
              <TableHead className="hidden sm:table-cell">Estado</TableHead>
              <TableHead>
                <span className="sr-only">Acciones</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredServices.map((service) => (
              <TableRow key={service.id}>
                <TableCell className="font-medium">{service.project}</TableCell>
                <TableCell>{service.origin} → {service.destination}</TableCell>
                <TableCell className="hidden md:table-cell">{service.date}</TableCell>
                 <TableCell className="hidden md:table-cell">{service.driver}</TableCell>
                <TableCell className="hidden sm:table-cell">
                  <Badge
                    variant={
                      service.status === 'Programado'
                        ? 'outline'
                        : service.status === 'En curso'
                        ? 'default'
                        : 'secondary'
                    }
                    className={`${service.status === 'En curso' ? 'bg-blue-500' : service.status === 'Programado' ? 'bg-yellow-400' : 'bg-green-500'} text-white`}
                  >
                    {service.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                      <DropdownMenuItem>Ver Detalles</DropdownMenuItem>
                      <DropdownMenuItem>Editar</DropdownMenuItem>
                      <DropdownMenuItem>Cancelar</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};


export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Gestión de Servicios">
        <CreateServiceDialog />
      </PageHeader>
      <Tabs defaultValue="ongoing">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="scheduled">Programados 🟡</TabsTrigger>
          <TabsTrigger value="ongoing">En Curso 🔵</TabsTrigger>
          <TabsTrigger value="completed">Finalizados 🟢</TabsTrigger>
        </TabsList>
        <TabsContent value="scheduled">
            <ServiceTable status="Programado" />
        </TabsContent>
        <TabsContent value="ongoing">
            <ServiceTable status="En curso" />
        </TabsContent>
        <TabsContent value="completed">
            <ServiceTable status="Finalizado" />
        </TabsContent>
      </Tabs>
    </>
  );
}
