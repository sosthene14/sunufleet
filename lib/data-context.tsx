"use client"

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from "react"
import {
  generateCompanies,
  generateVehicles,
  generateInvoices,
  generateRevenueHistory,
  generateAlerts,
  type Company,
  type Vehicle,
  type Invoice,
  type Alert,
  type RevenueData,
} from "./mock-data"

interface DataContextType {
  companies: Company[]
  vehicles: Vehicle[]
  invoices: Invoice[]
  alerts: Alert[]
  revenueHistory: RevenueData[]
  isLoading: boolean
}

const DataContext = createContext<DataContextType | undefined>(undefined)

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [companies] = useState<Company[]>(() => generateCompanies())
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [invoices] = useState<Invoice[]>([])
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [revenueHistory] = useState<RevenueData[]>(() => generateRevenueHistory())
  const [isLoading, setIsLoading] = useState(true)
  const vehiclesRef = useRef<Vehicle[]>([])
  const companiesRef = useRef<Company[]>(companies)

  useEffect(() => {
    const generatedVehicles = generateVehicles(companiesRef.current)
    const generatedInvoices = generateInvoices(companiesRef.current)
    const generatedAlerts = generateAlerts(generatedVehicles)
    vehiclesRef.current = generatedVehicles
    setVehicles(generatedVehicles)
    setAlerts(generatedAlerts)
    setIsLoading(false)
    // We use invoices from state init but for completeness:
    void generatedInvoices
  }, [])

  const [invoicesState] = useState<Invoice[]>(() => {
    // will be populated after mount
    return []
  })

  // Simulate vehicle movement
  const updateVehicles = useCallback(() => {
    setVehicles((prev) => {
      return prev.map((v) => {
        if (v.statut === "hors_ligne") {
          // 2% chance to come back online
          if (Math.random() < 0.02) {
            return {
              ...v,
              statut: "en_mouvement" as const,
              moteurAllume: true,
              vitesse: Math.floor(Math.random() * 60 + 20),
              dernierSignal: new Date().toISOString(),
            }
          }
          return v
        }
        if (v.statut === "arret_long") {
          if (Math.random() < 0.05) {
            return {
              ...v,
              statut: "en_mouvement" as const,
              moteurAllume: true,
              vitesse: Math.floor(Math.random() * 40 + 20),
              dernierSignal: new Date().toISOString(),
            }
          }
          return v
        }
        if (v.statut === "arret_court") {
          if (Math.random() < 0.15) {
            return {
              ...v,
              statut: "en_mouvement" as const,
              vitesse: Math.floor(Math.random() * 50 + 20),
              dernierSignal: new Date().toISOString(),
            }
          }
          if (Math.random() < 0.03) {
            return { ...v, statut: "arret_long" as const, dernierSignal: new Date().toISOString() }
          }
          return { ...v, dernierSignal: new Date().toISOString() }
        }

        // en_mouvement
        const deltaLat = (Math.random() - 0.5) * 0.002
        const deltaLng = (Math.random() - 0.5) * 0.002
        const newSpeed = Math.max(0, v.vitesse + Math.floor((Math.random() - 0.5) * 20))
        const newDirection = (v.direction + Math.floor((Math.random() - 0.5) * 30) + 360) % 360
        
        // Diminuer le carburant progressivement quand le véhicule est en mouvement
        const fuelConsumption = v.statut === "en_mouvement" ? Math.random() * 0.5 : 0
        const newFuelLevel = Math.max(0, (v.niveauCarburant || 100) - fuelConsumption)

        // 5% chance to stop
        if (Math.random() < 0.05) {
          return {
            ...v,
            statut: "arret_court" as const,
            vitesse: 0,
            dernierSignal: new Date().toISOString(),
            niveauCarburant: newFuelLevel,
          }
        }
        // 1% chance to go offline
        if (Math.random() < 0.01) {
          return {
            ...v,
            statut: "hors_ligne" as const,
            vitesse: 0,
            moteurAllume: false,
            dernierSignal: new Date().toISOString(),
            niveauCarburant: newFuelLevel,
          }
        }

        return {
          ...v,
          latitude: v.latitude + deltaLat,
          longitude: v.longitude + deltaLng,
          vitesse: Math.min(120, newSpeed),
          direction: newDirection,
          dernierSignal: new Date().toISOString(),
          niveauCarburant: newFuelLevel,
        }
      })
    })
  }, [])

  useEffect(() => {
    const interval = setInterval(updateVehicles, 4000)
    return () => clearInterval(interval)
  }, [updateVehicles])

  const contextInvoices = invoicesState.length > 0 ? invoicesState : generateInvoices(companies)

  return (
    <DataContext.Provider
      value={{
        companies,
        vehicles,
        invoices: contextInvoices,
        alerts,
        revenueHistory,
        isLoading,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const context = useContext(DataContext)
  if (!context) throw new Error("useData must be used within DataProvider")
  return context
}
