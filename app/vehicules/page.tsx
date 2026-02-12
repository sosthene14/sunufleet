"use client"

import { useState, useMemo } from "react"
import { useData } from "@/lib/data-context"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Search, Truck, Car, Bike, Package } from "lucide-react"
import type { VehicleStatus, VehicleType } from "@/lib/mock-data"

function vehicleTypeIcon(type: VehicleType) {
  switch (type) {
    case "camion": return <Truck className="h-4 w-4" />
    case "voiture": return <Car className="h-4 w-4" />
    case "moto": return <Bike className="h-4 w-4" />
    case "utilitaire": return <Package className="h-4 w-4" />
  }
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

export default function VehiculesPage() {
  const { vehicles, companies, isLoading } = useData()
  const [search, setSearch] = useState("")
  const [filterType, setFilterType] = useState<string>("all")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [filterCompany, setFilterCompany] = useState<string>("all")

  const filtered = useMemo(() => {
    return vehicles.filter((v) => {
      const matchSearch = v.immatriculation.toLowerCase().includes(search.toLowerCase()) || v.entrepriseName.toLowerCase().includes(search.toLowerCase())
      const matchType = filterType === "all" || v.type === filterType
      const matchStatus = filterStatus === "all" || v.statut === filterStatus
      const matchCompany = filterCompany === "all" || v.entrepriseId === filterCompany
      return matchSearch && matchType && matchStatus && matchCompany
    })
  }, [vehicles, search, filterType, filterStatus, filterCompany])

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  const movingCount = vehicles.filter((v) => v.statut === "en_mouvement").length
  const stoppedCount = vehicles.filter((v) => v.statut === "arret_court" || v.statut === "arret_long").length
  const offlineCount = vehicles.filter((v) => v.statut === "hors_ligne").length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Véhicules</h1>
        <p className="text-muted-foreground">{vehicles.length} véhicules au total</p>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 grid-cols-2 sm:grid-cols-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-foreground">{vehicles.length}</p>
            <p className="text-xs text-muted-foreground">Total</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-emerald-600">{movingCount}</p>
            <p className="text-xs text-muted-foreground">En mouvement</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-amber-600">{stoppedCount}</p>
            <p className="text-xs text-muted-foreground">{"À l'arrêt"}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-muted-foreground">{offlineCount}</p>
            <p className="text-xs text-muted-foreground">Hors ligne</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Rechercher par immatriculation ou entreprise..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={filterCompany} onValueChange={setFilterCompany}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Entreprise" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes</SelectItem>
                {companies.map((c) => (
                  <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-full sm:w-36">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous types</SelectItem>
                <SelectItem value="camion">Camion</SelectItem>
                <SelectItem value="voiture">Voiture</SelectItem>
                <SelectItem value="moto">Moto</SelectItem>
                <SelectItem value="utilitaire">Utilitaire</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous statuts</SelectItem>
                <SelectItem value="en_mouvement">En mouvement</SelectItem>
                <SelectItem value="arret_court">Arrêt court</SelectItem>
                <SelectItem value="arret_long">Arrêt long</SelectItem>
                <SelectItem value="hors_ligne">Hors ligne</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Truck className="h-4 w-4 text-primary" />
            {filtered.length} véhicule{filtered.length > 1 ? "s" : ""}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Immatriculation</TableHead>
                  <TableHead>Entreprise</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Vitesse</TableHead>
                  <TableHead>Position</TableHead>
                  <TableHead>Dernier signal</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.slice(0, 50).map((v) => (
                  <TableRow key={v.id}>
                    <TableCell className="font-medium">{v.immatriculation}</TableCell>
                    <TableCell className="text-muted-foreground">{v.entrepriseName}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 capitalize">
                        {vehicleTypeIcon(v.type)}
                        {v.type}
                      </div>
                    </TableCell>
                    <TableCell>{vehicleStatusBadge(v.statut)}</TableCell>
                    <TableCell className="text-right">{v.vitesse} km/h</TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {v.latitude.toFixed(4)}, {v.longitude.toFixed(4)}
                    </TableCell>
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
    </div>
  )
}
