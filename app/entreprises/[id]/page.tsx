"use client"

import { use, useMemo } from "react"
import Link from "next/link"
import { useData } from "@/lib/data-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  ArrowLeft,
  Building2,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Truck,
  DollarSign,
  FileText,
  CreditCard,
} from "lucide-react"
import type { VehicleStatus, InvoiceStatus } from "@/lib/mock-data"

function formatCFA(amount: number): string {
  return new Intl.NumberFormat("fr-FR").format(amount) + " FCFA"
}

function vehicleStatusBadge(status: VehicleStatus) {
  const map: Record<VehicleStatus, { label: string; className: string }> = {
    en_mouvement: { label: "En mouvement", className: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-0" },
    arret_court: { label: "Arrêt court", className: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-0" },
    arret_long: { label: "Arrêt long", className: "bg-red-500/10 text-red-700 dark:text-red-400 border-0" },
    hors_ligne: { label: "Hors ligne", className: "bg-muted text-muted-foreground border-0" },
  }
  const { label, className } = map[status]
  return <Badge className={className}>{label}</Badge>
}

function invoiceStatusBadge(status: InvoiceStatus) {
  const map: Record<InvoiceStatus, { className: string }> = {
    "Payée": { className: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-0" },
    "En attente": { className: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-0" },
    "En retard": { className: "bg-red-500/10 text-red-700 dark:text-red-400 border-0" },
  }
  return <Badge className={map[status].className}>{status}</Badge>
}

export default function CompanyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { companies, vehicles, invoices } = useData()

  const company = useMemo(() => companies.find((c) => c.id === id), [companies, id])
  const companyVehicles = useMemo(() => vehicles.filter((v) => v.entrepriseId === id), [vehicles, id])
  const companyInvoices = useMemo(() => invoices.filter((inv) => inv.entrepriseId === id), [invoices, id])

  if (!company) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4">
        <p className="text-muted-foreground">Entreprise non trouvée</p>
        <Button asChild variant="outline">
          <Link href="/entreprises">Retour</Link>
        </Button>
      </div>
    )
  }

  const initials = company.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  const movingVehicles = companyVehicles.filter((v) => v.statut === "en_mouvement").length
  const totalPaid = companyInvoices.filter((inv) => inv.statut === "Payée").reduce((s, inv) => s + inv.montant, 0)

  return (
    <div className="space-y-6">
      <Button variant="ghost" asChild className="gap-2 px-0 text-muted-foreground hover:text-foreground">
        <Link href="/entreprises">
          <ArrowLeft className="h-4 w-4" />
          Retour aux entreprises
        </Link>
      </Button>

      {/* Company Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-start">
            <Avatar className="h-16 w-16 shrink-0">
              <AvatarFallback className="bg-primary text-primary-foreground text-lg font-bold">{initials}</AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-foreground">{company.name}</h1>
                  <p className="text-sm text-muted-foreground">NINEA: {company.ninea}</p>
                </div>
                <div className="flex gap-2">
                  <Badge
                    variant="outline"
                    className={
                      company.plan === "Enterprise"
                        ? "border-amber-500/30 text-amber-700 dark:text-amber-400"
                        : company.plan === "Professional"
                        ? "border-emerald-500/30 text-emerald-700 dark:text-emerald-400"
                        : "border-primary/30 text-primary"
                    }
                  >
                    {company.plan}
                  </Badge>
                  <Badge
                    className={
                      company.planStatus === "Actif"
                        ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-0"
                        : company.planStatus === "Suspendu"
                        ? "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-0"
                        : "bg-red-500/10 text-red-700 dark:text-red-400 border-0"
                    }
                  >
                    {company.planStatus}
                  </Badge>
                </div>
              </div>
              <div className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4 shrink-0" />
                  {company.address}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-4 w-4 shrink-0" />
                  {company.contactEmail}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="h-4 w-4 shrink-0" />
                  {company.contactPhone}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4 shrink-0" />
                  Inscrit le {company.dateInscription}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Véhicules actifs</p>
              <p className="text-xl font-bold text-foreground">{companyVehicles.length}</p>
              <p className="text-xs text-emerald-600">{movingVehicles} en mouvement</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600">
              <DollarSign className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Revenu mensuel</p>
              <p className="text-xl font-bold text-foreground">{formatCFA(company.mrr)}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600">
              <CreditCard className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total payé</p>
              <p className="text-xl font-bold text-foreground">{formatCFA(totalPaid)}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Fin abonnement</p>
              <p className="text-xl font-bold text-foreground">{company.dateFinAbonnement}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Vehicles Table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Truck className="h-4 w-4 text-primary" />
            Véhicules ({companyVehicles.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Immatriculation</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Vitesse</TableHead>
                  <TableHead>Dernier signal</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {companyVehicles.map((v) => (
                  <TableRow key={v.id}>
                    <TableCell className="font-medium">{v.immatriculation}</TableCell>
                    <TableCell className="capitalize">{v.type}</TableCell>
                    <TableCell>{vehicleStatusBadge(v.statut)}</TableCell>
                    <TableCell>{v.vitesse} km/h</TableCell>
                    <TableCell className="text-muted-foreground">
                      {new Date(v.dernierSignal).toLocaleTimeString("fr-FR")}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Invoices Table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <FileText className="h-4 w-4 text-primary" />
            Historique des factures
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Période</TableHead>
                  <TableHead className="text-right">Montant</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Échéance</TableHead>
                  <TableHead>Date paiement</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {companyInvoices.map((inv) => (
                  <TableRow key={inv.id}>
                    <TableCell className="font-medium">{inv.periode}</TableCell>
                    <TableCell className="text-right">{formatCFA(inv.montant)}</TableCell>
                    <TableCell>{invoiceStatusBadge(inv.statut)}</TableCell>
                    <TableCell className="text-muted-foreground">{inv.dateEcheance}</TableCell>
                    <TableCell className="text-muted-foreground">{inv.datePaiement || "—"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
