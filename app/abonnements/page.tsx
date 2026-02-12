"use client"

import { useData } from "@/lib/data-context"
import { subscriptionPlans } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Check, CreditCard, Users, TrendingUp } from "lucide-react"

function formatCFA(amount: number): string {
  return new Intl.NumberFormat("fr-FR").format(amount) + " FCFA"
}

export default function AbonnementsPage() {
  const { companies } = useData()

  const planStats = subscriptionPlans.map((plan) => {
    const planCompanies = companies.filter((c) => c.plan === plan.name)
    const activeCount = planCompanies.filter((c) => c.planStatus === "Actif").length
    const totalMRR = planCompanies.reduce((sum, c) => sum + c.mrr, 0)
    return { ...plan, companyCount: planCompanies.length, activeCount, totalMRR }
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Abonnements</h1>
        <p className="text-muted-foreground">Configuration des formules et suivi des abonnements</p>
      </div>

      {/* Summary Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <CreditCard className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Formules actives</p>
              <p className="text-xl font-bold text-foreground">{subscriptionPlans.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Abonnés actifs</p>
              <p className="text-xl font-bold text-foreground">
                {companies.filter((c) => c.planStatus === "Actif").length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">MRR Total</p>
              <p className="text-xl font-bold text-foreground">
                {formatCFA(planStats.reduce((s, p) => s + p.totalMRR, 0))}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Plans Grid */}
      <div className="grid gap-6 md:grid-cols-3">
        {planStats.map((plan, i) => (
          <Card key={plan.id} className={i === 1 ? "ring-2 ring-primary" : ""}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{plan.name}</CardTitle>
                {i === 1 && <Badge className="bg-primary text-primary-foreground border-0">Populaire</Badge>}
              </div>
              <div className="pt-2">
                <span className="text-3xl font-bold text-foreground">{formatCFA(plan.pricePerVehicle)}</span>
                <span className="text-sm text-muted-foreground"> / véhicule / mois</span>
              </div>
              <p className="text-sm text-muted-foreground">
                {plan.minVehicles} - {plan.maxVehicles === 999 ? "illimité" : plan.maxVehicles} véhicules
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="rounded-lg bg-muted p-3 space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Entreprises</span>
                  <span className="font-medium text-foreground">{plan.companyCount}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Actives</span>
                  <span className="font-medium text-emerald-600">{plan.activeCount}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">MRR</span>
                  <span className="font-medium text-foreground">{formatCFA(plan.totalMRR)}</span>
                </div>
              </div>

              <Button variant={i === 1 ? "default" : "outline"} className="w-full">
                Modifier les tarifs
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent subscription changes */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Historique des changements de tarifs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { date: "2025-10-15", plan: "Professional", change: "6500 FCFA -> 6500 FCFA (pas de changement)", user: "Admin" },
              { date: "2025-08-01", plan: "Enterprise", change: "5500 FCFA -> 5000 FCFA (-9%)", user: "Admin" },
              { date: "2025-06-15", plan: "Starter", change: "7500 FCFA -> 8000 FCFA (+7%)", user: "Admin" },
              { date: "2025-03-01", plan: "Professional", change: "7000 FCFA -> 6500 FCFA (-7%)", user: "Admin" },
            ].map((change, i) => (
              <div key={i} className="flex items-center justify-between rounded-lg border border-border p-3">
                <div>
                  <p className="text-sm font-medium text-foreground">{change.plan}</p>
                  <p className="text-xs text-muted-foreground">{change.change}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">{change.date}</p>
                  <p className="text-xs text-muted-foreground">{change.user}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
