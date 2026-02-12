"use client"

import { Save, Upload, Palette, CreditCard, Mail, Shield } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6 animate-fade-up">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground">Configure your platform settings</p>
      </div>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="rounded-xl flex-wrap h-auto gap-1 p-1">
          <TabsTrigger value="general" className="rounded-lg gap-2">
            <Palette className="h-4 w-4" />
            General
          </TabsTrigger>
          <TabsTrigger value="payments" className="rounded-lg gap-2">
            <CreditCard className="h-4 w-4" />
            Payments
          </TabsTrigger>
          <TabsTrigger value="email" className="rounded-lg gap-2">
            <Mail className="h-4 w-4" />
            Email
          </TabsTrigger>
          <TabsTrigger value="security" className="rounded-lg gap-2">
            <Shield className="h-4 w-4" />
            Security
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="mt-4">
          <div className="flex flex-col gap-6">
            {/* Branding */}
            <Card className="border shadow-sm rounded-2xl">
              <CardHeader>
                <CardTitle className="text-base font-semibold">Branding</CardTitle>
                <CardDescription>Customize your platform appearance</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-5">
                <div>
                  <Label>Logo</Label>
                  <div className="mt-1.5 flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold text-xl">
                      E
                    </div>
                    <Button variant="outline" className="gap-2 rounded-xl">
                      <Upload className="h-4 w-4" />
                      Upload Logo
                    </Button>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="siteName">Site Name</Label>
                    <Input id="siteName" defaultValue="EduSphere" className="mt-1.5" />
                  </div>
                  <div>
                    <Label htmlFor="tagline">Tagline</Label>
                    <Input id="tagline" defaultValue="Learn Today. Lead Tomorrow." className="mt-1.5" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="primaryColor">Primary Color</Label>
                  <div className="mt-1.5 flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary border" />
                    <Input id="primaryColor" defaultValue="#4338CA" className="max-w-[180px] font-mono" />
                  </div>
                </div>
                <Button className="gap-2 rounded-xl w-fit"><Save className="h-4 w-4" />Save Changes</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="payments" className="mt-4">
          <Card className="border shadow-sm rounded-2xl">
            <CardHeader>
              <CardTitle className="text-base font-semibold">Payment Configuration</CardTitle>
              <CardDescription>Manage payment gateway API keys</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <div>
                <Label htmlFor="stripePublic">Stripe Publishable Key</Label>
                <Input id="stripePublic" type="password" defaultValue="pk_test_..." className="mt-1.5 font-mono" />
              </div>
              <div>
                <Label htmlFor="stripeSecret">Stripe Secret Key</Label>
                <Input id="stripeSecret" type="password" defaultValue="sk_test_..." className="mt-1.5 font-mono" />
              </div>
              <Separator />
              <div>
                <Label htmlFor="paypalClient">PayPal Client ID</Label>
                <Input id="paypalClient" type="password" defaultValue="AaBbCcDd..." className="mt-1.5 font-mono" />
              </div>
              <div className="flex items-center justify-between rounded-xl border p-4">
                <div>
                  <p className="text-sm font-medium text-foreground">Test Mode</p>
                  <p className="text-xs text-muted-foreground">Use sandbox credentials for testing</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Button className="gap-2 rounded-xl w-fit"><Save className="h-4 w-4" />Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="email" className="mt-4">
          <Card className="border shadow-sm rounded-2xl">
            <CardHeader>
              <CardTitle className="text-base font-semibold">Email Configuration</CardTitle>
              <CardDescription>SMTP settings for transactional emails</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="smtpHost">SMTP Host</Label>
                  <Input id="smtpHost" defaultValue="smtp.gmail.com" className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="smtpPort">SMTP Port</Label>
                  <Input id="smtpPort" defaultValue="587" className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="smtpUser">Username</Label>
                  <Input id="smtpUser" defaultValue="noreply@edusphere.com" className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="smtpPass">Password</Label>
                  <Input id="smtpPass" type="password" defaultValue="********" className="mt-1.5" />
                </div>
              </div>
              <div>
                <Label htmlFor="fromName">From Name</Label>
                <Input id="fromName" defaultValue="EduSphere" className="mt-1.5" />
              </div>
              <div className="flex items-center justify-between rounded-xl border p-4">
                <div>
                  <p className="text-sm font-medium text-foreground">SSL/TLS</p>
                  <p className="text-xs text-muted-foreground">Enable secure email connection</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Button className="gap-2 rounded-xl w-fit"><Save className="h-4 w-4" />Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="mt-4">
          <Card className="border shadow-sm rounded-2xl">
            <CardHeader>
              <CardTitle className="text-base font-semibold">Security Settings</CardTitle>
              <CardDescription>Configure authentication and security options</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <div className="flex items-center justify-between rounded-xl border p-4">
                <div>
                  <p className="text-sm font-medium text-foreground">Two-Factor Authentication</p>
                  <p className="text-xs text-muted-foreground">Require 2FA for admin accounts</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between rounded-xl border p-4">
                <div>
                  <p className="text-sm font-medium text-foreground">Email Verification</p>
                  <p className="text-xs text-muted-foreground">Require email verification for new accounts</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between rounded-xl border p-4">
                <div>
                  <p className="text-sm font-medium text-foreground">Social Login</p>
                  <p className="text-xs text-muted-foreground">Allow Google and GitHub sign in</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div>
                <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                <Input id="sessionTimeout" type="number" defaultValue="60" className="mt-1.5 max-w-[180px]" />
              </div>
              <Button className="gap-2 rounded-xl w-fit"><Save className="h-4 w-4" />Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
