"use client"

import { useEffect, useRef, useState } from "react"
import type { Vehicle } from "@/lib/mock-data"

interface FleetMapProps {
  vehicles: Vehicle[]
  height?: string
  selectedVehicle?: string | null
  onVehicleClick?: (vehicle: Vehicle) => void
}

function getStatusColor(statut: Vehicle["statut"]): string {
  switch (statut) {
    case "en_mouvement": return "#16a34a"
    case "arret_court": return "#ea580c"
    case "arret_long": return "#dc2626"
    case "hors_ligne": return "#9ca3af"
  }
}

function getVehicleIcon(type: Vehicle["type"]): string {
  switch (type) {
    case "camion": return "🚛"
    case "voiture": return "🚗"
    case "moto": return "🏍️"
    case "utilitaire": return "🚐"
  }
}

export function FleetMap({ vehicles, height = "100%", selectedVehicle, onVehicleClick }: FleetMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<any>(null)
  const markersRef = useRef<Map<string, any>>(new Map())
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return

    const loadMap = async () => {
      const L = (await import("leaflet")).default
      await import("leaflet/dist/leaflet.css")

      const map = L.map(mapRef.current!, {
        center: [14.4974, -14.4524], // Centre du Sénégal
        zoom: 7, // Zoom pour voir tout le pays
        zoomControl: true,
      })

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
      }).addTo(map)

      mapInstanceRef.current = map
      setIsLoaded(true)
    }

    loadMap()

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (!isLoaded || !mapInstanceRef.current) return
    const L = require("leaflet")
    const map = mapInstanceRef.current

    // Update or create markers
    const currentIds = new Set<string>()

    vehicles.forEach((vehicle) => {
      currentIds.add(vehicle.id)
      const icon = getVehicleIcon(vehicle.type)

      const markerIcon = L.divIcon({
        html: `<div style="
          display:flex;align-items:center;justify-content:center;
          width:32px;height:32px;
          font-size:20px;cursor:pointer;
          ${vehicle.id === selectedVehicle ? 'transform:scale(1.3);z-index:999;' : ''}
        ">${icon}</div>`,
        className: "",
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      })

      const statusLabels: Record<string, string> = {
        en_mouvement: "En mouvement",
        arret_court: "Arrêt court",
        arret_long: "Arrêt long",
        hors_ligne: "Hors ligne",
      }
      
      const color = getStatusColor(vehicle.statut)

      const popupContent = `
        <div style="min-width:200px;font-family:system-ui,sans-serif;">
          <div style="font-weight:700;font-size:14px;margin-bottom:4px;">${vehicle.immatriculation}</div>
          <div style="font-size:12px;color:#666;margin-bottom:8px;">${vehicle.entrepriseName}</div>
          <div style="display:grid;gap:4px;font-size:12px;">
            <div style="display:flex;justify-content:space-between;">
              <span style="color:#888;">Statut</span>
              <span style="color:${color};font-weight:600;">${statusLabels[vehicle.statut]}</span>
            </div>
            <div style="display:flex;justify-content:space-between;">
              <span style="color:#888;">Vitesse</span>
              <span style="font-weight:500;">${vehicle.vitesse} km/h</span>
            </div>
            <div style="display:flex;justify-content:space-between;">
              <span style="color:#888;">Moteur</span>
              <span style="font-weight:500;">${vehicle.moteurAllume ? "Allumé" : "Éteint"}</span>
            </div>
            <div style="display:flex;justify-content:space-between;">
              <span style="color:#888;">Carburant</span>
              <span style="font-weight:500;color:${vehicle.niveauCarburant < 20 ? '#dc2626' : vehicle.niveauCarburant < 40 ? '#ea580c' : '#16a34a'};">${Math.round(vehicle.niveauCarburant)}%</span>
            </div>
            <div style="display:flex;justify-content:space-between;">
              <span style="color:#888;">Type</span>
              <span style="font-weight:500;text-transform:capitalize;">${vehicle.type}</span>
            </div>
            <div style="display:flex;justify-content:space-between;">
              <span style="color:#888;">Signal</span>
              <span style="font-weight:500;">${new Date(vehicle.dernierSignal).toLocaleTimeString("fr-FR")}</span>
            </div>
          </div>
        </div>
      `

      const existingMarker = markersRef.current.get(vehicle.id)
      if (existingMarker) {
        existingMarker.setLatLng([vehicle.latitude, vehicle.longitude])
        existingMarker.setIcon(markerIcon)
        existingMarker.setPopupContent(popupContent)
      } else {
        const marker = L.marker([vehicle.latitude, vehicle.longitude], { icon: markerIcon })
          .addTo(map)
          .bindPopup(popupContent)

        marker.on("click", () => {
          onVehicleClick?.(vehicle)
        })

        markersRef.current.set(vehicle.id, marker)
      }
    })

    // Remove markers for vehicles that no longer exist
    markersRef.current.forEach((marker, id) => {
      if (!currentIds.has(id)) {
        map.removeLayer(marker)
        markersRef.current.delete(id)
      }
    })
  }, [vehicles, isLoaded, selectedVehicle, onVehicleClick])

  return (
    <div ref={mapRef} style={{ height, width: "100%", borderRadius: "var(--radius)" }} />
  )
}
