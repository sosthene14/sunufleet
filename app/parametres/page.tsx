"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Settings, Bell, Shield, Globe } from "lucide-react"

export default function ParametresPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Paramètres</h1>
        <p className="text-muted-foreground">Configuration de la plateforme SunuFleet</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* General */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Settings className="h-4 w-4 text-primary" />
              Général
            </CardTitle>
            <CardDescription>Paramètres généraux de la plateforme</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="platform-name">Nom de la plateforme</Label>
              <Input id="platform-name" defaultValue="SunuFleet" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="admin-email">Email administrateur</Label>
              <Input id="admin-email" defaultValue="admin@sunufleet.sn" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="support-phone">Téléphone support</Label>
              <Input id="support-phone" defaultValue="+221 33 820 00 00" />
            </div>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Enregistrer</Button>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Bell className="h-4 w-4 text-primary" />
              Notifications
            </CardTitle>
            <CardDescription>Gérez vos préférences de notifications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Alertes vitesse</p>
                <p className="text-xs text-muted-foreground">Notification en cas de vitesse excessive</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Alertes zone</p>
                <p className="text-xs text-muted-foreground">Notification entrée/sortie de zone</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Alertes batterie</p>
                <p className="text-xs text-muted-foreground">Notification batterie GPS faible</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Email quotidien</p>
                <p className="text-xs text-muted-foreground">Résumé journalier par email</p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        {/* Security */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Shield className="h-4 w-4 text-primary" />
              Sécurité
            </CardTitle>
            <CardDescription>Paramètres de sécurité du compte</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="current-password">Mot de passe actuel</Label>
              <Input id="current-password" type="password" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-password">Nouveau mot de passe</Label>
              <Input id="new-password" type="password" />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Authentification 2FA</p>
                <p className="text-xs text-muted-foreground">Protection supplémentaire</p>
              </div>
              <Switch />
            </div>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Mettre à jour</Button>
          </CardContent>
        </Card>

        {/* Localization */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Globe className="h-4 w-4 text-primary" />
              Localisation
            </CardTitle>
            <CardDescription>Préférences régionales</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Langue</p>
                <p className="text-xs text-muted-foreground">Français (Sénégal)</p>
              </div>
              <Button variant="outline" size="sm">Modifier</Button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Fuseau horaire</p>
                <p className="text-xs text-muted-foreground">Africa/Dakar (UTC+0)</p>
              </div>
              <Button variant="outline" size="sm">Modifier</Button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Devise</p>
                <p className="text-xs text-muted-foreground">FCFA (XOF)</p>
              </div>
              <Button variant="outline" size="sm">Modifier</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
