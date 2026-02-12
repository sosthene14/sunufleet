"use client"

import { useData } from "@/lib/data-context"
import { StatCard } from "@/components/stat-card"
import { Building2, Truck, DollarSign, TrendingUp, Users, Activity } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts"

function formatCFA(amount: number): string {
  if (amount >= 1000000) return `${(amount / 1000000).toFixed(1)}M FCFA`
  if (amount >= 1000) return `${(amount / 1000).toFixed(0)}K FCFA`
  return `${amount} FCFA`
}

const PIE_COLORS = ["hsl(211,100%,40%)", "hsl(145,63%,42%)", "hsl(30,90%,50%)"]

export default function DashboardPage() {
  const { companies, vehicles, revenueHistory, isLoading } = useData()

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  const totalVehicles = vehicles.length
  const totalCompanies = companies.length
  const activeCompanies = companies.filter((c) => c.planStatus === "Actif").length
  const totalMRR = companies.filter((c) => c.planStatus === "Actif").reduce((sum, c) => sum + c.mrr, 0)
  const currentMonthRevenue = revenueHistory[revenueHistory.length - 1]?.total || 0
  const prevMonthRevenue = revenueHistory[revenueHistory.length - 2]?.total || 1
  const growthRate = (((currentMonthRevenue - prevMonthRevenue) / prevMonthRevenue) * 100).toFixed(1)

  // Subscription distribution
  const planDistribution = [
    { name: "Starter", value: companies.filter((c) => c.plan === "Starter").length },
    { name: "Professional", value: companies.filter((c) => c.plan === "Professional").length },
    { name: "Enterprise", value: companies.filter((c) => c.plan === "Enterprise").length },
  ]

  // New clients per month (simulated)
  const newClientsData = revenueHistory.map((r) => ({
    month: r.month,
    clients: Math.floor(Math.random() * 3) + 1,
  }))

  // Vehicle status distribution
  const movingCount = vehicles.filter((v) => v.statut === "en_mouvement").length
  const stoppedCount = vehicles.filter((v) => v.statut === "arret_court" || v.statut === "arret_long").length
  const offlineCount = vehicles.filter((v) => v.statut === "hors_ligne").length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Vue d{"'"}ensemble de la plateforme SunuFleet</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard
          title="Entreprises clientes"
          value={String(totalCompanies)}
          subtitle={`${activeCompanies} actives`}
          icon={Building2}
        />
        <StatCard
          title="Véhicules suivis"
          value={String(totalVehicles)}
          subtitle={`${movingCount} en mouvement`}
          icon={Truck}
          iconClassName="bg-emerald-500/10 text-emerald-600"
        />
        <StatCard
          title="MRR"
          value={formatCFA(totalMRR)}
          trend={{ value: `${growthRate}%`, positive: Number(growthRate) > 0 }}
          icon={DollarSign}
          iconClassName="bg-amber-500/10 text-amber-600"
        />
        <StatCard
          title="Revenus du mois"
          value={formatCFA(currentMonthRevenue)}
          icon={TrendingUp}
          iconClassName="bg-primary/10 text-primary"
        />
        <StatCard
          title="Taux de rétention"
          value={`${Math.round((activeCompanies / totalCompanies) * 100)}%`}
          icon={Users}
          iconClassName="bg-violet-500/10 text-violet-600"
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Revenue Line Chart */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Évolution des revenus</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueHistory}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="month" className="text-xs" tick={{ fill: "hsl(215,16%,47%)" }} />
                  <YAxis tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`} className="text-xs" tick={{ fill: "hsl(215,16%,47%)" }} />
                  <Tooltip
                    formatter={(value: number) => [formatCFA(value), ""]}
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--card-foreground))",
                    }}
                  />
                  <Line type="monotone" dataKey="total" stroke="hsl(211,100%,40%)" strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                  <Line type="monotone" dataKey="abonnements" stroke="hsl(145,63%,42%)" strokeWidth={1.5} strokeDasharray="5 5" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Plan Distribution */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Répartition abonnements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={planDistribution} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                    {planDistribution.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--card-foreground))",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 flex justify-center gap-4">
              {planDistribution.map((item, i) => (
                <div key={item.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[i] }} />
                  {item.name}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Second row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* New clients */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Nouveaux clients par mois</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={newClientsData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="month" className="text-xs" tick={{ fill: "hsl(215,16%,47%)" }} />
                  <YAxis className="text-xs" tick={{ fill: "hsl(215,16%,47%)" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--card-foreground))",
                    }}
                  />
                  <Bar dataKey="clients" fill="hsl(211,100%,40%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Vehicles live status */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" />
              État des véhicules en direct
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-lg bg-emerald-500/10 p-4">
                <div>
                  <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">En mouvement</p>
                  <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">{movingCount}</p>
                </div>
                <div className="text-3xl font-bold text-emerald-600/20">{((movingCount / totalVehicles) * 100).toFixed(0)}%</div>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-amber-500/10 p-4">
                <div>
                  <p className="text-sm font-medium text-amber-700 dark:text-amber-400">{"À l'arrêt"}</p>
                  <p className="text-2xl font-bold text-amber-700 dark:text-amber-400">{stoppedCount}</p>
                </div>
                <div className="text-3xl font-bold text-amber-600/20">{((stoppedCount / totalVehicles) * 100).toFixed(0)}%</div>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-muted p-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Hors ligne</p>
                  <p className="text-2xl font-bold text-muted-foreground">{offlineCount}</p>
                </div>
                <div className="text-3xl font-bold text-muted-foreground/20">{((offlineCount / totalVehicles) * 100).toFixed(0)}%</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
