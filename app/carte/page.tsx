"use client"

import { useState, useMemo, useCallback } from "react"
import { useData } from "@/lib/data-context"
import { FleetMap } from "@/components/fleet-map"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Search, Map, Truck, Car, Bike, Package } from "lucide-react"
import type { Vehicle, VehicleStatus, VehicleType } from "@/lib/mock-data"

function vehicleTypeIcon(type: VehicleType) {
  switch (type) {
    case "camion": return <Truck className="h-3.5 w-3.5" />
    case "voiture": return <Car className="h-3.5 w-3.5" />
    case "moto": return <Bike className="h-3.5 w-3.5" />
    case "utilitaire": return <Package className="h-3.5 w-3.5" />
  }
}

function statusDot(status: VehicleStatus) {
  const colors: Record<VehicleStatus, string> = {
    en_mouvement: "bg-emerald-500",
    arret_court: "bg-amber-500",
    arret_long: "bg-red-500",
    hors_ligne: "bg-gray-400",
  }
  return <span className={`inline-block h-2.5 w-2.5 rounded-full ${colors[status]}`} />
}

export default function CartePage() {
  const { vehicles, companies, isLoading } = useData()
  const [filterCompany, setFilterCompany] = useState<string>("all")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [filterType, setFilterType] = useState<string>("all")
  const [search, setSearch] = useState("")
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null)

  const filteredVehicles = useMemo(() => {
    return vehicles.filter((v) => {
      const matchCompany = filterCompany === "all" || v.entrepriseId === filterCompany
      const matchStatus = filterStatus === "all" || v.statut === filterStatus
      const matchType = filterType === "all" || v.type === filterType
      const matchSearch = !search || v.immatriculation.toLowerCase().includes(search.toLowerCase())
      return matchCompany && matchStatus && matchType && matchSearch
    })
  }, [vehicles, filterCompany, filterStatus, filterType, search])

  const handleVehicleClick = useCallback((vehicle: Vehicle) => {
    setSelectedVehicle(vehicle.id)
  }, [])

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  const movingCount = filteredVehicles.filter((v) => v.statut === "en_mouvement").length
  const stoppedCount = filteredVehicles.filter((v) => v.statut === "arret_court" || v.statut === "arret_long").length
  const offlineCount = filteredVehicles.filter((v) => v.statut === "hors_ligne").length

  return (
    <div className="flex h-[calc(100vh-7rem)] flex-col gap-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Map className="h-6 w-6 text-primary" />
            Carte Globale
          </h1>
          <p className="text-muted-foreground">{filteredVehicles.length} véhicules affichés</p>
        </div>
        <div className="flex flex-wrap gap-3 text-sm">
          <Badge className="bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-0 gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            {movingCount} en mouvement
          </Badge>
          <Badge className="bg-amber-500/10 text-amber-700 dark:text-amber-400 border-0 gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            {stoppedCount} {"à l'arrêt"}
          </Badge>
          <Badge className="bg-muted text-muted-foreground border-0 gap-1.5">
            <span className="h-2 w-2 rounded-full bg-gray-400" />
            {offlineCount} hors ligne
          </Badge>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-3">
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Rechercher immatriculation..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-9 pl-9 text-sm"
              />
            </div>
            <Select value={filterCompany} onValueChange={setFilterCompany}>
              <SelectTrigger className="h-9 w-full text-sm sm:w-44">
                <SelectValue placeholder="Entreprise" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les entreprises</SelectItem>
                {companies.map((c) => (
                  <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="h-9 w-full text-sm sm:w-40">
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
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="h-9 w-full text-sm sm:w-36">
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
          </div>
        </CardContent>
      </Card>

      {/* Map + Vehicle List */}
      <div className="flex flex-1 gap-4 overflow-hidden">
        <div className="flex-1 overflow-hidden rounded-lg border border-border">
          <FleetMap
            vehicles={filteredVehicles}
            selectedVehicle={selectedVehicle}
            onVehicleClick={handleVehicleClick}
          />
        </div>

        {/* Side panel - vehicle list */}
        <Card className="hidden w-80 shrink-0 lg:flex lg:flex-col">
          <CardHeader className="pb-2 shrink-0">
            <CardTitle className="text-sm">Véhicules ({filteredVehicles.length})</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto p-2">
            <div className="space-y-1">
              {filteredVehicles.slice(0, 40).map((v) => (
                <button
                  key={v.id}
                  onClick={() => setSelectedVehicle(v.id)}
                  className={`w-full rounded-lg p-2.5 text-left transition-colors hover:bg-muted ${
                    selectedVehicle === v.id ? "bg-primary/5 ring-1 ring-primary/20" : ""
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {statusDot(v.statut)}
                    <span className="text-sm font-medium text-foreground">{v.immatriculation}</span>
                    <span className="ml-auto">{vehicleTypeIcon(v.type)}</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{v.entrepriseName}</span>
                    <span>{v.vitesse} km/h</span>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
