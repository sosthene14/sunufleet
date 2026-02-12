"use client"

import { useState, useMemo } from "react"
import { useData } from "@/lib/data-context"
import { FleetMap } from "@/components/fleet-map"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Radio,
  AlertTriangle,
  Gauge,
  MapPin,
  StopCircle,
  BatteryLow,
  Activity,
  Truck,
  Clock,
} from "lucide-react"
import type { Alert } from "@/lib/mock-data"

function alertIcon(type: Alert["type"]) {
  switch (type) {
    case "vitesse": return <Gauge className="h-4 w-4 text-red-500" />
    case "zone": return <MapPin className="h-4 w-4 text-amber-500" />
    case "arret": return <StopCircle className="h-4 w-4 text-amber-500" />
    case "batterie": return <BatteryLow className="h-4 w-4 text-muted-foreground" />
  }
}

function severityBadge(severity: Alert["severity"]) {
  switch (severity) {
    case "high": return <Badge className="bg-red-500/10 text-red-700 dark:text-red-400 border-0 text-[10px] px-1.5 py-0">Urgent</Badge>
    case "medium": return <Badge className="bg-amber-500/10 text-amber-700 dark:text-amber-400 border-0 text-[10px] px-1.5 py-0">Moyen</Badge>
    case "low": return <Badge className="bg-muted text-muted-foreground border-0 text-[10px] px-1.5 py-0">Faible</Badge>
  }
}

function timeAgo(timestamp: string): string {
  const now = new Date()
  const then = new Date(timestamp)
  const diffMs = now.getTime() - then.getTime()
  const diffMin = Math.floor(diffMs / 60000)
  if (diffMin < 1) return "À l'instant"
  if (diffMin < 60) return `Il y a ${diffMin} min`
  const diffH = Math.floor(diffMin / 60)
  if (diffH < 24) return `Il y a ${diffH}h`
  return `Il y a ${Math.floor(diffH / 24)}j`
}

export default function SuiviPage() {
  const { vehicles, alerts, isLoading } = useData()
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null)

  const activeVehicles = useMemo(() => vehicles.filter((v) => v.statut !== "hors_ligne"), [vehicles])
  const movingCount = vehicles.filter((v) => v.statut === "en_mouvement").length
  const stoppedCount = vehicles.filter((v) => v.statut === "arret_court" || v.statut === "arret_long").length
  const activeAlerts = alerts.filter((a) => a.severity === "high").length

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  return (
    <div className="flex h-[calc(100vh-7rem)] flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Radio className="h-6 w-6 text-primary" />
            Suivi Temps Réel
          </h1>
          <p className="text-muted-foreground">Vue opérationnelle en direct</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
          </span>
          <span className="text-sm font-medium text-emerald-600">En direct</span>
        </div>
      </div>

      {/* Live Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-3 p-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10">
              <Truck className="h-4 w-4 text-emerald-600" />
            </div>
            <div>
              <p className="text-lg font-bold text-foreground">{movingCount}</p>
              <p className="text-[11px] text-muted-foreground">En mouvement</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10">
              <StopCircle className="h-4 w-4 text-amber-600" />
            </div>
            <div>
              <p className="text-lg font-bold text-foreground">{stoppedCount}</p>
              <p className="text-[11px] text-muted-foreground">{"À l'arrêt"}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <Activity className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-lg font-bold text-foreground">{activeVehicles.length}</p>
              <p className="text-[11px] text-muted-foreground">Véhicules actifs</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/10">
              <AlertTriangle className="h-4 w-4 text-red-600" />
            </div>
            <div>
              <p className="text-lg font-bold text-foreground">{activeAlerts}</p>
              <p className="text-[11px] text-muted-foreground">Alertes urgentes</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Map + Side Panel */}
      <div className="flex flex-1 gap-4 overflow-hidden">
        {/* Map */}
        <div className="flex-1 overflow-hidden rounded-lg border border-border">
          <FleetMap
            vehicles={activeVehicles}
            selectedVehicle={selectedVehicle}
            onVehicleClick={(v) => setSelectedVehicle(v.id)}
          />
        </div>

        {/* Side Panel */}
        <div className="hidden w-80 shrink-0 flex-col gap-4 lg:flex">
          {/* Alerts */}
          <Card className="flex flex-1 flex-col">
            <CardHeader className="pb-2 shrink-0">
              <CardTitle className="flex items-center gap-2 text-sm">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                Alertes en temps réel
                <Badge className="ml-auto bg-red-500/10 text-red-700 dark:text-red-400 border-0 text-[10px]">
                  {alerts.length}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-hidden p-0">
              <ScrollArea className="h-full px-4 pb-4">
                <div className="space-y-2">
                  {alerts.map((alert) => (
                    <div
                      key={alert.id}
                      className="rounded-lg border border-border p-2.5 transition-colors hover:bg-muted/50"
                    >
                      <div className="flex items-start gap-2">
                        {alertIcon(alert.type)}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="truncate text-xs font-medium text-foreground">{alert.message}</p>
                          </div>
                          <div className="mt-1 flex items-center gap-2">
                            <span className="text-[10px] text-muted-foreground">{alert.entrepriseName}</span>
                            {severityBadge(alert.severity)}
                          </div>
                        </div>
                      </div>
                      <p className="mt-1 flex items-center gap-1 text-[10px] text-muted-foreground">
                        <Clock className="h-2.5 w-2.5" />
                        {timeAgo(alert.timestamp)}
                      </p>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Timeline */}
          <Card className="shrink-0">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Événements récents</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="space-y-3">
                {[
                  { time: "14:32", event: "DK-4521-AB a quitté la zone de Dakar", type: "info" },
                  { time: "14:28", event: "SL-8832-CD arrêt prolongé détecté", type: "warning" },
                  { time: "14:15", event: "TH-2210-EF vitesse excessive (125 km/h)", type: "danger" },
                  { time: "14:02", event: "KL-5567-GH est revenu en ligne", type: "success" },
                  { time: "13:45", event: "DK-9901-IJ batterie GPS faible (12%)", type: "info" },
                ].map((event, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className={`h-2 w-2 rounded-full ${
                        event.type === "danger" ? "bg-red-500" :
                        event.type === "warning" ? "bg-amber-500" :
                        event.type === "success" ? "bg-emerald-500" : "bg-primary"
                      }`} />
                      {i < 4 && <div className="w-px flex-1 bg-border" />}
                    </div>
                    <div className="pb-3">
                      <p className="text-[11px] font-medium text-foreground">{event.event}</p>
                      <p className="text-[10px] text-muted-foreground">{event.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
