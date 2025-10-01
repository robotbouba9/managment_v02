"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Bell, Search, Settings, LogOut, User } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface HeaderProps {
  user: { name: string; email: string; role: string } | null
  onLogout: () => void
  onToggleSidebar: () => void
  onNavigate?: (tab: string) => void
}

export function Header({ user, onLogout, onToggleSidebar, onNavigate }: HeaderProps) {
  const [notifications] = useState([
    {
      id: "1",
      title: "مخزون منخفض",
      message: "منتج iPhone 15 Pro وصل إلى الحد الأدنى",
      time: "منذ 5 دقائق",
      isRead: false,
      type: "warning",
    },
    {
      id: "2",
      title: "عملية بيع جديدة",
      message: "تم إتمام عملية بيع بقيمة 2,500 ريال",
      time: "منذ 15 دقيقة",
      isRead: false,
      type: "success",
    },
    {
      id: "3",
      title: "عميل جديد",
      message: "تم تسجيل عميل جديد: فاطمة أحمد",
      time: "منذ 30 دقيقة",
      isRead: true,
      type: "info",
    },
  ])

  const unreadCount = notifications.filter((n) => !n.isRead).length

  return (
    <header className="bg-slate-800 border-b border-slate-700 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
            <Input
              placeholder="البحث في النظام..."
              className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 pr-10"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="text-slate-400 hover:text-white relative"
                onClick={() => onNavigate?.("notifications")}
              >
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center bg-red-600 text-xs">
                    {unreadCount}
                  </Badge>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 bg-slate-800 border-slate-700" align="end">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-white">الإشعارات</h4>
                  <Badge variant="secondary">{unreadCount} جديد</Badge>
                </div>
                <div className="space-y-3 max-h-80 overflow-y-auto">
                  {notifications.slice(0, 5).map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-3 rounded-lg border ${
                        notification.isRead ? "bg-slate-700/50 border-slate-600" : "bg-slate-700 border-blue-600"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h5 className="font-medium text-white text-sm">{notification.title}</h5>
                            {!notification.isRead && <div className="w-2 h-2 bg-blue-600 rounded-full"></div>}
                          </div>
                          <p className="text-xs text-slate-400 mt-1">{notification.message}</p>
                          <p className="text-xs text-slate-500 mt-1">{notification.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="pt-2 border-t border-slate-700">
                  <Button
                    variant="ghost"
                    className="w-full text-blue-400 hover:text-blue-300"
                    onClick={() => onNavigate?.("notifications")}
                  >
                    عرض جميع الإشعارات
                  </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>

          <Button
            variant="ghost"
            size="sm"
            className="text-slate-400 hover:text-white"
            onClick={() => onNavigate?.("settings")}
          >
            <Settings className="h-5 w-5" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2 text-slate-300 hover:text-white">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-blue-600 text-white">{user?.name?.charAt(0) || "U"}</AvatarFallback>
                </Avatar>
                <div className="text-right">
                  <p className="text-sm font-medium">{user?.name}</p>
                  <p className="text-xs text-slate-400">{user?.role}</p>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-slate-800 border-slate-700">
              <DropdownMenuLabel className="text-slate-200">حسابي</DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-slate-700" />
              <DropdownMenuItem className="text-slate-300 hover:text-white hover:bg-slate-700">
                <User className="mr-2 h-4 w-4" />
                الملف الشخصي
              </DropdownMenuItem>
              <DropdownMenuItem className="text-slate-300 hover:text-white hover:bg-slate-700">
                <Settings className="mr-2 h-4 w-4" />
                الإعدادات
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-slate-700" />
              <DropdownMenuItem className="text-red-400 hover:text-red-300 hover:bg-slate-700" onClick={onLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                تسجيل الخروج
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
