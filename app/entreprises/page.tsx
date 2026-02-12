"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { useData } from "@/lib/data-context"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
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
import { Search, Plus, Eye, Pencil, Ban, Building2 } from "lucide-react"
import type { SubscriptionPlan, SubscriptionStatus } from "@/lib/mock-data"

function formatCFA(amount: number): string {
  return new Intl.NumberFormat("fr-FR").format(amount) + " FCFA"
}

function statusBadge(status: SubscriptionStatus) {
  switch (status) {
    case "Actif":
      return <Badge className="bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-400 border-0">Actif</Badge>
    case "Suspendu":
      return <Badge className="bg-amber-500/10 text-amber-700 hover:bg-amber-500/20 dark:text-amber-400 border-0">Suspendu</Badge>
    case "Expiré":
      return <Badge className="bg-red-500/10 text-red-700 hover:bg-red-500/20 dark:text-red-400 border-0">Expiré</Badge>
  }
}

function planBadge(plan: SubscriptionPlan) {
  switch (plan) {
    case "Starter":
      return <Badge variant="outline" className="border-primary/30 text-primary">Starter</Badge>
    case "Professional":
      return <Badge variant="outline" className="border-emerald-500/30 text-emerald-700 dark:text-emerald-400">Professional</Badge>
    case "Enterprise":
      return <Badge variant="outline" className="border-amber-500/30 text-amber-700 dark:text-amber-400">Enterprise</Badge>
  }
}

export default function EntreprisesPage() {
  const { companies, isLoading } = useData()
  const [search, setSearch] = useState("")
  const [filterPlan, setFilterPlan] = useState<string>("all")
  const [filterStatus, setFilterStatus] = useState<string>("all")

  const filtered = useMemo(() => {
    return companies.filter((c) => {
      const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.contactName.toLowerCase().includes(search.toLowerCase())
      const matchPlan = filterPlan === "all" || c.plan === filterPlan
      const matchStatus = filterStatus === "all" || c.planStatus === filterStatus
      return matchSearch && matchPlan && matchStatus
    })
  }, [companies, search, filterPlan, filterStatus])

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Entreprises</h1>
          <p className="text-muted-foreground">{companies.length} entreprises enregistrées</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" />
          Ajouter une entreprise
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Rechercher par nom ou contact..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={filterPlan} onValueChange={setFilterPlan}>
              <SelectTrigger className="w-full sm:w-44">
                <SelectValue placeholder="Formule" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les formules</SelectItem>
                <SelectItem value="Starter">Starter</SelectItem>
                <SelectItem value="Professional">Professional</SelectItem>
                <SelectItem value="Enterprise">Enterprise</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full sm:w-44">
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="Actif">Actif</SelectItem>
                <SelectItem value="Suspendu">Suspendu</SelectItem>
                <SelectItem value="Expiré">Expiré</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Building2 className="h-4 w-4 text-primary" />
            {filtered.length} entreprise{filtered.length > 1 ? "s" : ""}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Entreprise</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead className="text-center">Véhicules</TableHead>
                  <TableHead>Formule</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">MRR</TableHead>
                  <TableHead>Inscription</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((company) => (
                  <TableRow key={company.id} className="group">
                    <TableCell className="font-medium">{company.name}</TableCell>
                    <TableCell>
                      <div>
                        <p className="text-sm">{company.contactName}</p>
                        <p className="text-xs text-muted-foreground">{company.contactEmail}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">{company.vehicleCount}</TableCell>
                    <TableCell>{planBadge(company.plan)}</TableCell>
                    <TableCell>{statusBadge(company.planStatus)}</TableCell>
                    <TableCell className="text-right font-medium">{formatCFA(company.mrr)}</TableCell>
                    <TableCell className="text-muted-foreground">{company.dateInscription}</TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="icon" asChild className="h-8 w-8">
                          <Link href={`/entreprises/${company.id}`}>
                            <Eye className="h-4 w-4" />
                            <span className="sr-only">Voir</span>
                          </Link>
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Pencil className="h-4 w-4" />
                          <span className="sr-only">Modifier</span>
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                          <Ban className="h-4 w-4" />
                          <span className="sr-only">Suspendre</span>
                        </Button>
                      </div>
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
