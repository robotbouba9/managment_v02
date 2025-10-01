"use client"

import { Button } from "@/components/ui/button"
import {
  LayoutDashboard,
  Package,
  Users,
  FileText,
  ChevronLeft,
  ChevronRight,
  Store,
  Settings,
  Tags,
  Bell,
  Shield,
  CreditCard,
  Receipt,
} from "lucide-react"

interface SidebarProps {
  activeTab: string
  setActiveTab: (tab: string) => void
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

export function Sidebar({ activeTab, setActiveTab, isOpen, setIsOpen }: SidebarProps) {
  const menuItems = [
    { id: "dashboard", label: "لوحة التحكم", icon: LayoutDashboard },
    { id: "inventory", label: "إدارة المخزون", icon: Package },
    { id: "categories", label: "إدارة الفئات", icon: Tags },
    { id: "advanced-pos", label: "نقطة البيع المتقدمة", icon: CreditCard },
    { id: "sales", label: "المبيعات", icon: Receipt },
    { id: "customers", label: "إدارة العملاء", icon: Users },
    { id: "reports", label: "التقارير والتصدير", icon: FileText },
    
    { id: "notifications", label: "الإشعارات", icon: Bell },
    { id: "settings", label: "الإعدادات", icon: Settings },
  ]

  return (
    <div
      className={`fixed left-0 top-0 h-full bg-slate-800 border-r border-slate-700 transition-all duration-300 z-50 ${
        isOpen ? "w-64" : "w-16"
      }`}
    >
      <div className="p-4">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-blue-600 rounded-lg">
            <Store className="h-6 w-6 text-white" />
          </div>
          {isOpen && (
            <div>
              <h2 className="font-bold text-lg text-white">نظام المخزون</h2>
              <p className="text-xs text-slate-400">الإصدار المتقدم</p>
            </div>
          )}
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <Button
                key={item.id}
                variant={activeTab === item.id ? "default" : "ghost"}
                className={`w-full justify-start gap-3 h-12 ${
                  activeTab === item.id
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "text-slate-300 hover:text-white hover:bg-slate-700"
                } ${!isOpen && "px-3"}`}
                onClick={() => setActiveTab(item.id)}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                {isOpen && <span className="text-right">{item.label}</span>}
              </Button>
            )
          })}
        </nav>
      </div>

      <Button
        variant="ghost"
        size="sm"
        className="absolute -right-3 top-6 bg-slate-800 border border-slate-700 rounded-full p-1 text-slate-400 hover:text-white"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
      </Button>
    </div>
  )
}
