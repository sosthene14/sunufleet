// SunuFleet Mock Data

export type VehicleType = "camion" | "voiture" | "moto" | "utilitaire"
export type VehicleStatus = "en_mouvement" | "arret_court" | "arret_long" | "hors_ligne"
export type SubscriptionPlan = "Starter" | "Professional" | "Enterprise"
export type SubscriptionStatus = "Actif" | "Suspendu" | "Expiré"
export type InvoiceStatus = "Payée" | "En attente" | "En retard"

export interface Company {
  id: string
  name: string
  ninea: string
  address: string
  contactName: string
  contactEmail: string
  contactPhone: string
  plan: SubscriptionPlan
  planStatus: SubscriptionStatus
  vehicleCount: number
  mrr: number
  dateInscription: string
  dateFinAbonnement: string
}

export interface Vehicle {
  id: string
  immatriculation: string
  entrepriseId: string
  entrepriseName: string
  type: VehicleType
  latitude: number
  longitude: number
  vitesse: number
  statut: VehicleStatus
  moteurAllume: boolean
  dernierSignal: string
  direction: number
  niveauCarburant: number // Pourcentage de 0 à 100
}

export interface Invoice {
  id: string
  entrepriseId: string
  entrepriseName: string
  periode: string
  montant: number
  statut: InvoiceStatus
  dateEcheance: string
  datePaiement?: string
}

export interface Alert {
  id: string
  type: "vitesse" | "zone" | "arret" | "batterie"
  vehicleId: string
  vehicleImmat: string
  entrepriseName: string
  message: string
  timestamp: string
  severity: "high" | "medium" | "low"
}

export interface RevenueData {
  month: string
  abonnements: number
  materiel: number
  services: number
  total: number
}

const COMPANY_NAMES = [
  "TransLog SARL",
  "DakarExpress",
  "SenegalBTP",
  "CourseRapide",
  "LogisTrans",
  "AfricaMove",
  "SahelTransport",
  "TerWay",
  "DiamniadioLogistics",
  "ThiesTransit",
  "KaolackFreight",
  "ZiguinchorExpress",
]

const CONTACT_NAMES = [
  "Moussa Diop",
  "Fatou Sall",
  "Ibrahima Ndiaye",
  "Aminata Ba",
  "Ousmane Faye",
  "Mariama Diallo",
  "Cheikh Mbaye",
  "Aissatou Sy",
  "Abdoulaye Gueye",
  "Ndeye Diouf",
  "Mamadou Kane",
  "Sokhna Thiam",
]

// Coordonnées des principales villes du Sénégal
const SENEGAL_CITIES = [
  { name: "Dakar", lat: 14.6937, lng: -17.4441 },
  { name: "Thiès", lat: 14.7886, lng: -16.9260 },
  { name: "Kaolack", lat: 14.1500, lng: -16.0767 },
  { name: "Saint-Louis", lat: 16.0179, lng: -16.4897 },
  { name: "Ziguinchor", lat: 12.5833, lng: -16.2667 },
  { name: "Mbour", lat: 14.4167, lng: -16.9667 },
  { name: "Touba", lat: 14.8500, lng: -15.8833 },
  { name: "Rufisque", lat: 14.7167, lng: -17.2667 },
  { name: "Diourbel", lat: 14.6500, lng: -16.2333 },
  { name: "Louga", lat: 15.6167, lng: -16.2167 },
  { name: "Tambacounda", lat: 13.7667, lng: -13.6667 },
  { name: "Kolda", lat: 12.8833, lng: -14.9500 },
  { name: "Matam", lat: 15.6556, lng: -13.2553 },
  { name: "Kédougou", lat: 12.5597, lng: -12.1750 },
  { name: "Fatick", lat: 14.3333, lng: -16.4167 },
  { name: "Sédhiou", lat: 12.7081, lng: -15.5569 },
]

function randomBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min
}

function randomInt(min: number, max: number): number {
  return Math.floor(randomBetween(min, max + 1))
}

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function generateImmatriculation(): string {
  const prefixes = ["DK", "TH", "KL", "ZG", "SL", "LG"]
  const prefix = randomItem(prefixes)
  const num = randomInt(1000, 9999)
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  const suffix = letters[randomInt(0, 25)] + letters[randomInt(0, 25)]
  return `${prefix}-${num}-${suffix}`
}

function generateNINEA(): string {
  return `${randomInt(10000000, 99999999)} ${randomItem(["2G3", "1H2", "3K1", "2L4"])}`
}

const planPricing: Record<SubscriptionPlan, number> = {
  Starter: 8000,
  Professional: 6500,
  Enterprise: 5000,
}

// Generate companies
export function generateCompanies(): Company[] {
  const plans: { plan: SubscriptionPlan; minV: number; maxV: number }[] = [
    { plan: "Professional", minV: 8, maxV: 10 },
    { plan: "Starter", minV: 3, maxV: 5 },
    { plan: "Professional", minV: 6, maxV: 8 },
    { plan: "Starter", minV: 2, maxV: 4 },
    { plan: "Professional", minV: 5, maxV: 7 },
    { plan: "Starter", minV: 3, maxV: 5 },
    { plan: "Starter", minV: 2, maxV: 4 },
    { plan: "Professional", minV: 4, maxV: 6 },
    { plan: "Enterprise", minV: 8, maxV: 12 },
    { plan: "Starter", minV: 2, maxV: 3 },
    { plan: "Professional", minV: 3, maxV: 5 },
    { plan: "Starter", minV: 2, maxV: 4 },
  ]

  const statuses: SubscriptionStatus[] = ["Actif", "Actif", "Actif", "Actif", "Actif", "Actif", "Actif", "Actif", "Suspendu", "Actif", "Expiré", "Actif"]

  return COMPANY_NAMES.map((name, i) => {
    const vehicleCount = randomInt(plans[i].minV, plans[i].maxV)
    const plan = plans[i].plan
    const mrr = vehicleCount * planPricing[plan]
    const monthsAgo = randomInt(3, 24)
    const dateInscription = new Date()
    dateInscription.setMonth(dateInscription.getMonth() - monthsAgo)
    const dateFin = new Date()
    dateFin.setMonth(dateFin.getMonth() + randomInt(1, 12))

    return {
      id: `comp-${i + 1}`,
      name,
      ninea: generateNINEA(),
      address: randomItem([
        "Dakar Plateau, Rue Carnot",
        "Almadies, Route de Ngor",
        "Guédiawaye, Avenue Lamine Guèye",
        "Pikine, Boulevard de la République",
        "Rufisque, Route Nationale",
        "Diamniadio, Zone Franche",
        "Mbour, Avenue Léopold Sédar Senghor",
        "Thiès, Rue de France",
        "Kaolack, Boulevard du Centenaire",
        "Ziguinchor, Avenue Émile Badiane",
        "Saint-Louis, Rue Blaise Diagne",
        "Touba, Avenue Serigne Touba",
      ]),
      contactName: CONTACT_NAMES[i],
      contactEmail: `${CONTACT_NAMES[i].toLowerCase().replace(" ", ".")}@${name.toLowerCase().replace(/\s/g, "")}.sn`,
      contactPhone: `+221 ${randomInt(70, 78)} ${randomInt(100, 999)} ${randomInt(10, 99)} ${randomInt(10, 99)}`,
      plan,
      planStatus: statuses[i],
      vehicleCount,
      mrr,
      dateInscription: dateInscription.toISOString().split("T")[0],
      dateFinAbonnement: dateFin.toISOString().split("T")[0],
    }
  })
}

// Generate vehicles for companies
export function generateVehicles(companies: Company[]): Vehicle[] {
  const vehicles: Vehicle[] = []
  const types: VehicleType[] = ["camion", "voiture", "moto", "utilitaire"]
  const statusWeights: { status: VehicleStatus; weight: number }[] = [
    { status: "en_mouvement", weight: 0.45 },
    { status: "arret_court", weight: 0.25 },
    { status: "arret_long", weight: 0.15 },
    { status: "hors_ligne", weight: 0.15 },
  ]

  function getRandomStatus(): VehicleStatus {
    const r = Math.random()
    let cumulative = 0
    for (const sw of statusWeights) {
      cumulative += sw.weight
      if (r <= cumulative) return sw.status
    }
    return "en_mouvement"
  }

  let vehicleIndex = 0
  let dakarVehicleCount = 0
  const maxDakarVehicles = 10
  
  for (const company of companies) {
    for (let j = 0; j < company.vehicleCount; j++) {
      const status = getRandomStatus()
      const type = randomItem(types)
      
      // Sélectionner une ville aléatoire du Sénégal
      // Si on a déjà 10 véhicules à Dakar, exclure Dakar des choix
      let availableCities = SENEGAL_CITIES
      if (dakarVehicleCount >= maxDakarVehicles) {
        availableCities = SENEGAL_CITIES.filter(city => city.name !== "Dakar")
      }
      
      const city = randomItem(availableCities)
      
      // Compter les véhicules à Dakar
      if (city.name === "Dakar") {
        dakarVehicleCount++
      }
      
      // Variation réduite autour de la ville (±0.03 degrés = ~3km)
      const latVariation = randomBetween(-0.03, 0.03)
      
      // Pour la longitude, on va TOUJOURS vers l'est (valeurs positives) pour éviter l'océan
      // Le Sénégal est à l'ouest de l'Afrique, donc aller vers l'est = aller vers l'intérieur des terres
      const lngVariation = randomBetween(0, 0.05) // Seulement des valeurs positives
      
      const lat = city.lat + latVariation
      const lng = city.lng + lngVariation // Toujours vers l'est (plus positif)
      
      const vitesse = status === "en_mouvement" ? randomInt(20, 100) : 0
      const moteurAllume = status === "en_mouvement" || status === "arret_court"
      const minutesAgo = status === "hors_ligne" ? randomInt(60, 480) : randomInt(0, 5)
      const dernierSignal = new Date(Date.now() - minutesAgo * 60000).toISOString()
      
      // Niveau de carburant: plus élevé si le véhicule est en mouvement
      const niveauCarburant = status === "en_mouvement" 
        ? randomInt(30, 100) 
        : randomInt(10, 100)

      vehicles.push({
        id: `veh-${vehicleIndex + 1}`,
        immatriculation: generateImmatriculation(),
        entrepriseId: company.id,
        entrepriseName: company.name,
        type,
        latitude: lat,
        longitude: lng,
        vitesse,
        statut: status,
        moteurAllume,
        dernierSignal,
        direction: randomInt(0, 360),
        niveauCarburant,
      })
      vehicleIndex++
    }
  }
  return vehicles
}

// Generate invoices
export function generateInvoices(companies: Company[]): Invoice[] {
  const invoices: Invoice[] = []
  const months = ["Jan 2025", "Fév 2025", "Mar 2025", "Avr 2025", "Mai 2025", "Jun 2025", "Jul 2025", "Aoû 2025", "Sep 2025", "Oct 2025", "Nov 2025", "Déc 2025"]
  let invoiceIndex = 0

  for (const company of companies) {
    for (let m = 0; m < months.length; m++) {
      const statut: InvoiceStatus = m < 10 ? "Payée" : m === 10 ? randomItem(["Payée", "En attente"]) : randomItem(["En attente", "En retard"])
      invoices.push({
        id: `inv-${invoiceIndex + 1}`,
        entrepriseId: company.id,
        entrepriseName: company.name,
        periode: months[m],
        montant: company.mrr,
        statut,
        dateEcheance: `2025-${String(m + 1).padStart(2, "0")}-15`,
        datePaiement: statut === "Payée" ? `2025-${String(m + 1).padStart(2, "0")}-${randomInt(5, 14)}` : undefined,
      })
      invoiceIndex++
    }
  }
  return invoices
}

// Generate revenue history
export function generateRevenueHistory(): RevenueData[] {
  const months = ["Jan", "Fév", "Mar", "Avr", "Mai", "Jun", "Jul", "Aoû", "Sep", "Oct", "Nov", "Déc"]
  let baseAbonnement = 1800000
  return months.map((month) => {
    const growth = randomBetween(0.02, 0.08)
    baseAbonnement = Math.round(baseAbonnement * (1 + growth))
    const materiel = Math.round(randomBetween(200000, 600000))
    const services = Math.round(randomBetween(100000, 400000))
    return {
      month,
      abonnements: baseAbonnement,
      materiel,
      services,
      total: baseAbonnement + materiel + services,
    }
  })
}

// Generate alerts
export function generateAlerts(vehicles: Vehicle[]): Alert[] {
  const movingVehicles = vehicles.filter((v) => v.statut === "en_mouvement")
  const alerts: Alert[] = []

  const alertTypes: { type: Alert["type"]; severity: Alert["severity"]; getMessage: (v: Vehicle) => string }[] = [
    { type: "vitesse", severity: "high", getMessage: (v) => `Vitesse excessive: ${randomInt(110, 140)} km/h - ${v.immatriculation}` },
    { type: "zone", severity: "medium", getMessage: (v) => `Sortie de zone autorisée - ${v.immatriculation}` },
    { type: "arret", severity: "medium", getMessage: (v) => `Arrêt anormal détecté - ${v.immatriculation}` },
    { type: "batterie", severity: "low", getMessage: (v) => `Batterie GPS faible (${randomInt(5, 20)}%) - ${v.immatriculation}` },
  ]

  for (let i = 0; i < 15; i++) {
    const vehicle = randomItem(movingVehicles.length > 0 ? movingVehicles : vehicles)
    const alertType = randomItem(alertTypes)
    const minutesAgo = randomInt(1, 120)
    alerts.push({
      id: `alert-${i + 1}`,
      type: alertType.type,
      vehicleId: vehicle.id,
      vehicleImmat: vehicle.immatriculation,
      entrepriseName: vehicle.entrepriseName,
      message: alertType.getMessage(vehicle),
      timestamp: new Date(Date.now() - minutesAgo * 60000).toISOString(),
      severity: alertType.severity,
    })
  }

  return alerts.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
}

// Subscription plans config
export const subscriptionPlans = [
  {
    id: "starter",
    name: "Starter",
    pricePerVehicle: 8000,
    minVehicles: 1,
    maxVehicles: 10,
    features: [
      "Géolocalisation temps réel",
      "Historique 7 jours",
      "1 utilisateur",
      "Support email",
      "Alertes basiques",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    pricePerVehicle: 6500,
    minVehicles: 11,
    maxVehicles: 50,
    features: [
      "Géolocalisation temps réel",
      "Historique 30 jours",
      "5 utilisateurs",
      "Support téléphone + email",
      "Alertes avancées",
      "Rapports mensuels",
      "Géofencing",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    pricePerVehicle: 5000,
    minVehicles: 50,
    maxVehicles: 999,
    features: [
      "Géolocalisation temps réel",
      "Historique illimité",
      "Utilisateurs illimités",
      "Support dédié 24/7",
      "Alertes personnalisées",
      "Rapports personnalisés",
      "Géofencing avancé",
      "API accès",
      "Formation sur site",
    ],
  },
]
