"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { 
  Settings, Store, Shield, Globe, Database, Bell, CreditCard, 
  Printer, Mail, Save, RefreshCw
} from "lucide-react"
import { useSettingsStore } from "@/lib/store/settings-store"
import { useToast } from "@/components/ui/use-toast"

export default function SettingsPanel() {
  const { toast } = useToast()
  const { 
    currency, setCurrency,
    business, updateBusinessSettings,
    system, updateSystemSettings,
    security, updateSecuritySettings,
    integration, updateIntegrationSettings,
    resetSettings
  } = useSettingsStore()

  // Local state for form handling
  const [businessForm, setBusinessForm] = useState(business)
  const [systemForm, setSystemForm] = useState(system)
  const [securityForm, setSecurityForm] = useState(security)
  const [integrationForm, setIntegrationForm] = useState(integration)
  const [activeTab, setActiveTab] = useState("business")

  // Sync local state with store when store changes
  useEffect(() => {
    setBusinessForm(business)
    setCurrency(business.currency || "SAR")
  }, [business, setCurrency])

  useEffect(() => {
    setSystemForm(system)
  }, [system])

  useEffect(() => {
    setSecurityForm(security)
  }, [security])

  useEffect(() => {
    setIntegrationForm(integration)
  }, [integration])

  // Save handlers
  const handleSaveBusinessSettings = () => {
    updateBusinessSettings(businessForm)
    setCurrency(businessForm.currency)
    
    toast({
      title: "تم حفظ الإعدادات",
      description: "تم حفظ إعدادات الأعمال بنجاح",
    })
  }

  const handleSaveSystemSettings = () => {
    updateSystemSettings(systemForm)
    
    toast({
      title: "تم حفظ الإعدادات",
      description: "تم حفظ إعدادات النظام بنجاح",
    })
  }

  const handleSaveSecuritySettings = () => {
    updateSecuritySettings(securityForm)
    
    toast({
      title: "تم حفظ الإعدادات",
      description: "تم حفظ إعدادات الأمان بنجاح",
    })
  }

  const handleSaveIntegrationSettings = () => {
    updateIntegrationSettings(integrationForm)
    
    toast({
      title: "تم حفظ الإعدادات",
      description: "تم حفظ إعدادات التكاملات بنجاح",
    })
  }

  const handleResetSettings = () => {
    resetSettings()
    
    toast({
      title: "تم إعادة تعيين الإعدادات",
      description: "تم إعادة تعيين جميع الإعدادات إلى القيم الافتراضية",
    })
  }

  // Toggle integration status
  const toggleIntegration = (key: keyof typeof integrationForm) => {
    setIntegrationForm(prev => ({
      ...prev,
      [key]: prev[key] === "enabled" ? "disabled" : "enabled"
    }))
  }

  return (
    <div className="space-y-6 text-white">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-600 rounded-lg">
            <Settings className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">System Settings</h1>
            <p className="text-slate-400">Manage and customize your business settings</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={handleResetSettings}
            className="flex items-center gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            Reset
          </Button>
        </div>
      </div>

      <Tabs defaultValue="business" className="w-full" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2 bg-slate-800">
          <TabsTrigger value="business">Business Settings</TabsTrigger>
          <TabsTrigger value="system">System Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="business">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Store className="h-5 w-5 text-blue-400" />
                <div>
                  <CardTitle className="text-white">Business Information</CardTitle>
                  <CardDescription className="text-slate-400">Store and company basic settings</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="businessName" className="text-white">Store Name (Arabic)</Label>
                  <Input
                    id="businessName"
                    value={businessForm.businessName}
                    onChange={(e) => setBusinessForm({ ...businessForm, businessName: e.target.value })}
                    className="bg-slate-900 border-slate-700"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="businessNameEn" className="text-white">Store Name (English)</Label>
                  <Input
                    id="businessNameEn"
                    value={businessForm.businessNameEn}
                    onChange={(e) => setBusinessForm({ ...businessForm, businessNameEn: e.target.value })}
                    className="bg-slate-900 border-slate-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="ownerName" className="text-white">Owner Name</Label>
                  <Input
                    id="ownerName"
                    value={businessForm.ownerName}
                    onChange={(e) => setBusinessForm({ ...businessForm, ownerName: e.target.value })}
                    className="bg-slate-900 border-slate-700"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-white">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={businessForm.email}
                    onChange={(e) => setBusinessForm({ ...businessForm, email: e.target.value })}
                    className="bg-slate-900 border-slate-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-white">Phone Number</Label>
                  <Input
                    id="phone"
                    value={businessForm.phone}
                    onChange={(e) => setBusinessForm({ ...businessForm, phone: e.target.value })}
                    className="bg-slate-900 border-slate-700"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address" className="text-white">Address</Label>
                  <Input
                    id="address"
                    value={businessForm.address}
                    onChange={(e) => setBusinessForm({ ...businessForm, address: e.target.value })}
                    className="bg-slate-900 border-slate-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="taxNumber" className="text-white">Tax Number</Label>
                  <Input
                    id="taxNumber"
                    value={businessForm.taxNumber}
                    onChange={(e) => setBusinessForm({ ...businessForm, taxNumber: e.target.value })}
                    className="bg-slate-900 border-slate-700"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="commercialRegister" className="text-white">Commercial Register</Label>
                  <Input
                    id="commercialRegister"
                    value={businessForm.commercialRegister}
                    onChange={(e) => setBusinessForm({ ...businessForm, commercialRegister: e.target.value })}
                    className="bg-slate-900 border-slate-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="currency" className="text-white">Currency</Label>
                  <Select
                    value={businessForm.currency}
                    onValueChange={(value) => setBusinessForm({ ...businessForm, currency: value })}
                  >
                    <SelectTrigger id="currency" className="bg-slate-900 border-slate-700">
                      <SelectValue placeholder="Select currency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="SAR">Saudi Riyal (SAR)</SelectItem>
                      <SelectItem value="USD">US Dollar (USD)</SelectItem>
                      <SelectItem value="EUR">Euro (EUR)</SelectItem>
                      <SelectItem value="AED">UAE Dirham (AED)</SelectItem>
                      <SelectItem value="DZD">Algerian Dinar (DZD)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="language" className="text-white">Language</Label>
                  <Select
                    value={businessForm.language}
                    onValueChange={(value) => setBusinessForm({ ...businessForm, language: value })}
                  >
                    <SelectTrigger id="language" className="bg-slate-900 border-slate-700">
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ar">Arabic</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone" className="text-white">Timezone</Label>
                  <Select
                    value={businessForm.timezone}
                    onValueChange={(value) => setBusinessForm({ ...businessForm, timezone: value })}
                  >
                    <SelectTrigger id="timezone" className="bg-slate-900 border-slate-700">
                      <SelectValue placeholder="Select timezone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Asia/Riyadh">Riyadh (GMT+3)</SelectItem>
                      <SelectItem value="Asia/Dubai">Dubai (GMT+4)</SelectItem>
                      <SelectItem value="Africa/Cairo">Cairo (GMT+2)</SelectItem>
                      <SelectItem value="Africa/Algiers">Algiers (GMT+1)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator className="bg-slate-700" />

              <div className="flex justify-end">
                <Button 
                  onClick={handleSaveBusinessSettings}
                  className="flex items-center gap-2"
                >
                  <Save className="h-4 w-4" />
                  Save Business Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="system">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Database className="h-5 w-5 text-blue-400" />
                <div>
                  <CardTitle className="text-white">System Settings</CardTitle>
                  <CardDescription className="text-slate-400">Configure system preferences and behavior</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dateFormat" className="text-white">Date Format</Label>
                  <Select
                    value={systemForm.dateFormat}
                    onValueChange={(value) => setSystemForm({ ...systemForm, dateFormat: value })}
                  >
                    <SelectTrigger id="dateFormat" className="bg-slate-900 border-slate-700">
                      <SelectValue placeholder="Select date format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                      <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                      <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="numberFormat" className="text-white">Number Format</Label>
                  <Select
                    value={systemForm.numberFormat}
                    onValueChange={(value) => setSystemForm({ ...systemForm, numberFormat: value })}
                  >
                    <SelectTrigger id="numberFormat" className="bg-slate-900 border-slate-700">
                      <SelectValue placeholder="Select number format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1,234.56">1,234.56</SelectItem>
                      <SelectItem value="1.234,56">1.234,56</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="inventoryAlertThreshold" className="text-white">Inventory Alert Threshold</Label>
                  <Input
                    id="inventoryAlertThreshold"
                    type="number"
                    value={systemForm.inventoryAlertThreshold}
                    onChange={(e) => setSystemForm({ ...systemForm, inventoryAlertThreshold: e.target.value })}
                    className="bg-slate-900 border-slate-700"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="receiptPrefix" className="text-white">Receipt Prefix</Label>
                  <Input
                    id="receiptPrefix"
                    value={systemForm.receiptPrefix}
                    onChange={(e) => setSystemForm({ ...systemForm, receiptPrefix: e.target.value })}
                    className="bg-slate-900 border-slate-700"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-white">Auto Backup</Label>
                    <p className="text-sm text-slate-400">Automatically backup your data daily</p>
                  </div>
                  <Switch
                    checked={systemForm.autoBackup === "enabled"}
                    onCheckedChange={(checked) => 
                      setSystemForm({ ...systemForm, autoBackup: checked ? "enabled" : "disabled" })
                    }
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-white">Email Notifications</Label>
                    <p className="text-sm text-slate-400">Receive email alerts for important events</p>
                  </div>
                  <Switch
                    checked={systemForm.emailNotifications === "enabled"}
                    onCheckedChange={(checked) => 
                      setSystemForm({ ...systemForm, emailNotifications: checked ? "enabled" : "disabled" })
                    }
                  />
                </div>
              </div>

              <Separator className="bg-slate-700" />

              <div className="flex justify-end">
                <Button 
                  onClick={handleSaveSystemSettings}
                  className="flex items-center gap-2"
                >
                  <Save className="h-4 w-4" />
                  Save System Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
