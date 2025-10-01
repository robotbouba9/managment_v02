"use client"

import { useState, lazy, Suspense } from "react"
import { Sidebar } from "./sidebar"
import { Header } from "./header"

// Lazy load components for better performance
const InventoryManagement = lazy(() => import("./inventory-management").then(mod => ({ default: mod.InventoryManagement })))
const CustomerManagement = lazy(() => import("./customer-management").then(mod => ({ default: mod.CustomerManagement })))
const AnalyticsDashboard = lazy(() => import("./analytics-dashboard").then(mod => ({ default: mod.AnalyticsDashboard })))
const ReportsExport = lazy(() => import("./reports-export").then(mod => ({ default: mod.ReportsExport })))
const CategoriesManagement = lazy(() => import("./categories-management").then(mod => ({ default: mod.CategoriesManagement })))
const NotificationsCenter = lazy(() => import("./notifications-center").then(mod => ({ default: mod.NotificationsCenter })))
const SettingsPanel = lazy(() => import("./settings-panel"))
const AdvancedPOS = lazy(() => import("./advanced-pos").then(mod => ({ default: mod.AdvancedPOS })))
const SalesPage = lazy(() => import("./sales-page").then(mod => ({ default: mod.SalesPage })))

// Loading component
const LoadingComponent = () => (
  <div className="flex items-center justify-center h-full min-h-[400px]">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
  </div>
)

interface DashboardProps {
  user: { name: string; email: string; role: string } | null
  onLogout: () => void
}

export function Dashboard({ user, onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const renderContent = () => {
    return (
      <Suspense fallback={<LoadingComponent />}>
        {(() => {
          switch (activeTab) {
            case "dashboard":
              return <AnalyticsDashboard />
            case "inventory":
              return <InventoryManagement />
            case "categories":
              return <CategoriesManagement />
            case "advanced-pos":
              return <AdvancedPOS />
            case "sales":
              return <SalesPage />
            case "customers":
              return <CustomerManagement />
            case "reports":
              return <ReportsExport />
            case "notifications":
              return <NotificationsCenter />
            case "settings":
              return <SettingsPanel />
            default:
              return <AnalyticsDashboard />
          }
        })()}
      </Suspense>
    )
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <div className="flex">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

        <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-16"}`}>
          <Header
            user={user}
            onLogout={onLogout}
            onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
            onNavigate={(tab) => setActiveTab(tab)}
          />

          <main className="p-6">{renderContent()}</main>
        </div>
      </div>
    </div>
  )
}
