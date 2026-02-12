"use client"

import { useState, useMemo } from "react"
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import { DollarSign, Download, FileText, TrendingUp, Wallet } from "lucide-react"
import type { InvoiceStatus } from "@/lib/mock-data"

function formatCFA(amount: number): string {
  return new Intl.NumberFormat("fr-FR").format(amount) + " FCFA"
}

function formatCFAShort(amount: number): string {
  if (amount >= 1000000) return `${(amount / 1000000).toFixed(1)}M`
  if (amount >= 1000) return `${(amount / 1000).toFixed(0)}K`
  return String(amount)
}

function invoiceStatusBadge(status: InvoiceStatus) {
  const map: Record<InvoiceStatus, { className: string }> = {
    "Payée": { className: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-0" },
    "En attente": { className: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-0" },
    "En retard": { className: "bg-red-500/10 text-red-700 dark:text-red-400 border-0" },
  }
  return <Badge className={map[status].className}>{status}</Badge>
}

export default function RevenusPage() {
  const { revenueHistory, invoices, isLoading } = useData()
  const [filterStatus, setFilterStatus] = useState<string>("all")

  const currentMonth = revenueHistory[revenueHistory.length - 1]
  const prevMonth = revenueHistory[revenueHistory.length - 2]

  const filteredInvoices = useMemo(() => {
    if (filterStatus === "all") return invoices
    return invoices.filter((inv) => inv.statut === filterStatus)
  }, [invoices, filterStatus])

  const totalPaid = invoices.filter((i) => i.statut === "Payée").reduce((s, i) => s + i.montant, 0)
  const totalPending = invoices.filter((i) => i.statut === "En attente").reduce((s, i) => s + i.montant, 0)
  const totalOverdue = invoices.filter((i) => i.statut === "En retard").reduce((s, i) => s + i.montant, 0)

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
          <h1 className="text-2xl font-bold text-foreground">Revenus et Facturation</h1>
          <p className="text-muted-foreground">Dashboard financier de la plateforme</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Export CSV
          </Button>
          <Button variant="outline" className="gap-2">
            <FileText className="h-4 w-4" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Monthly Summary */}
      {currentMonth && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <DollarSign className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Abonnements</p>
                <p className="text-xl font-bold text-foreground">{formatCFA(currentMonth.abonnements)}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600">
                <Wallet className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Matériel GPS</p>
                <p className="text-xl font-bold text-foreground">{formatCFA(currentMonth.materiel)}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Services</p>
                <p className="text-xl font-bold text-foreground">{formatCFA(currentMonth.services)}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <TrendingUp className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total du mois</p>
                <p className="text-xl font-bold text-foreground">{formatCFA(currentMonth.total)}</p>
                {prevMonth && (
                  <p className={`text-xs font-medium ${currentMonth.total > prevMonth.total ? "text-emerald-600" : "text-red-500"}`}>
                    {currentMonth.total > prevMonth.total ? "+" : ""}
                    {(((currentMonth.total - prevMonth.total) / prevMonth.total) * 100).toFixed(1)}%
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Revenue Chart */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">Revenus par catégorie (12 mois)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueHistory}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="month" className="text-xs" tick={{ fill: "hsl(215,16%,47%)" }} />
                <YAxis tickFormatter={(v) => formatCFAShort(v)} className="text-xs" tick={{ fill: "hsl(215,16%,47%)" }} />
                <Tooltip
                  formatter={(value: number, name: string) => [formatCFA(value), name === "abonnements" ? "Abonnements" : name === "materiel" ? "Matériel GPS" : "Services"]}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    color: "hsl(var(--card-foreground))",
                  }}
                />
                <Legend
                  formatter={(value) => value === "abonnements" ? "Abonnements" : value === "materiel" ? "Matériel GPS" : "Services"}
                />
                <Bar dataKey="abonnements" stackId="a" fill="hsl(211,100%,40%)" radius={[0, 0, 0, 0]} />
                <Bar dataKey="materiel" stackId="a" fill="hsl(145,63%,42%)" />
                <Bar dataKey="services" stackId="a" fill="hsl(30,90%,50%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Payment Status Summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Payées</p>
            <p className="text-lg font-bold text-emerald-600">{formatCFA(totalPaid)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">En attente</p>
            <p className="text-lg font-bold text-amber-600">{formatCFA(totalPending)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">En retard</p>
            <p className="text-lg font-bold text-red-600">{formatCFA(totalOverdue)}</p>
          </CardContent>
        </Card>
      </div>

      {/* Invoices Table */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="flex items-center gap-2 text-base">
              <FileText className="h-4 w-4 text-primary" />
              Factures
            </CardTitle>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full sm:w-44">
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="Payée">Payée</SelectItem>
                <SelectItem value="En attente">En attente</SelectItem>
                <SelectItem value="En retard">En retard</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Entreprise</TableHead>
                  <TableHead>Période</TableHead>
                  <TableHead className="text-right">Montant</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Échéance</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInvoices.slice(0, 30).map((inv) => (
                  <TableRow key={inv.id}>
                    <TableCell className="font-medium">{inv.entrepriseName}</TableCell>
                    <TableCell>{inv.periode}</TableCell>
                    <TableCell className="text-right">{formatCFA(inv.montant)}</TableCell>
                    <TableCell>{invoiceStatusBadge(inv.statut)}</TableCell>
                    <TableCell className="text-muted-foreground">{inv.dateEcheance}</TableCell>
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
