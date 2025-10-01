"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Bell,
  AlertTriangle,
  CheckCircle,
  Info,
  X,
  Settings,
  Volume2,
  VolumeX,
  Smartphone,
  Mail,
  MessageSquare,
} from "lucide-react"

interface Notification {
  id: string
  type: "warning" | "success" | "info" | "error"
  title: string
  message: string
  timestamp: string
  isRead: boolean
  category: "inventory" | "sales" | "system" | "customer"
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "warning",
    title: "مخزون منخفض",
    message: "منتج iPhone 15 Pro وصل إلى الحد الأدنى للمخزون (5 قطع متبقية)",
    timestamp: "منذ 5 دقائق",
    isRead: false,
    category: "inventory",
  },
  {
    id: "2",
    type: "success",
    title: "عملية بيع جديدة",
    message: "تم إتمام عملية بيع بقيمة 2,500 ريال للعميل أحمد محمد",
    timestamp: "منذ 15 دقيقة",
    isRead: false,
    category: "sales",
  },
  {
    id: "3",
    type: "info",
    title: "عميل جديد",
    message: "تم تسجيل عميل جديد: فاطمة أحمد - رقم الهاتف: 0501234567",
    timestamp: "منذ 30 دقيقة",
    isRead: true,
    category: "customer",
  },
  {
    id: "4",
    type: "error",
    title: "خطأ في النظام",
    message: "فشل في تحديث بيانات المنتج ID: 12345",
    timestamp: "منذ ساعة",
    isRead: false,
    category: "system",
  },
  {
    id: "5",
    type: "warning",
    title: "انتهاء صلاحية منتج",
    message: "منتج الحليب الطازج سينتهي خلال 3 أيام",
    timestamp: "منذ ساعتين",
    isRead: true,
    category: "inventory",
  },
]

export function NotificationsCenter() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications)
  const [notificationSettings, setNotificationSettings] = useState({
    soundEnabled: true,
    pushEnabled: true,
    emailEnabled: false,
    smsEnabled: true,
    lowStockAlerts: true,
    salesAlerts: true,
    systemAlerts: true,
    customerAlerts: true,
  })

  const unreadCount = notifications.filter((n) => !n.isRead).length

  const markAsRead = (id: string) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n)))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, isRead: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id))
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "error":
        return <AlertTriangle className="h-5 w-5 text-red-600" />
      default:
        return <Info className="h-5 w-5 text-blue-600" />
    }
  }

  const getNotificationBadgeColor = (type: string) => {
    switch (type) {
      case "warning":
        return "bg-yellow-100 text-yellow-800"
      case "success":
        return "bg-green-100 text-green-800"
      case "error":
        return "bg-red-100 text-red-800"
      default:
        return "bg-blue-100 text-blue-800"
    }
  }

  const getCategoryName = (category: string) => {
    switch (category) {
      case "inventory":
        return "المخزون"
      case "sales":
        return "المبيعات"
      case "system":
        return "النظام"
      case "customer":
        return "العملاء"
      default:
        return "عام"
    }
  }

  const filteredNotifications = (category?: string) => {
    if (!category) return notifications
    return notifications.filter((n) => n.category === category)
  }

  return (
    <div className="space-y-6 text-white">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center">
              <Bell className="h-8 w-8 text-blue-400" />
              <div className="mr-4">
                <p className="text-sm font-medium text-slate-400">إجمالي الإشعارات</p>
                <p className="text-2xl font-bold text-white">{notifications.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center">
              <AlertTriangle className="h-8 w-8 text-red-400" />
              <div className="mr-4">
                <p className="text-sm font-medium text-slate-400">غير مقروءة</p>
                <p className="text-2xl font-bold text-white">{unreadCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center">
              <CheckCircle className="h-8 w-8 text-green-400" />
              <div className="mr-4">
                <p className="text-sm font-medium text-slate-400">مقروءة</p>
                <p className="text-2xl font-bold text-white">{notifications.length - unreadCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center">
              <Settings className="h-8 w-8 text-purple-400" />
              <div className="mr-4">
                <p className="text-sm font-medium text-slate-400">الإعدادات النشطة</p>
                <p className="text-2xl font-bold text-white">{Object.values(notificationSettings).filter(Boolean).length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <div className="flex justify-between items-center mb-4">
          <TabsList className="grid w-full max-w-md grid-cols-5 bg-slate-800">
            <TabsTrigger value="all">الكل</TabsTrigger>
            <TabsTrigger value="inventory">المخزون</TabsTrigger>
            <TabsTrigger value="sales">المبيعات</TabsTrigger>
            <TabsTrigger value="customer">العملاء</TabsTrigger>
            <TabsTrigger value="settings">الإعدادات</TabsTrigger>
          </TabsList>

          <div className="flex gap-2">
            <Button variant="outline" onClick={markAllAsRead} className="border-slate-600 text-white hover:bg-slate-700">
              تحديد الكل كمقروء
            </Button>
          </div>
        </div>

        <TabsContent value="all">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">جميع الإشعارات</CardTitle>
              <CardDescription className="text-slate-400">عرض جميع الإشعارات الواردة</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 rounded-lg border ${
                      notification.isRead
                        ? "bg-slate-700/50 border-slate-600"
                        : "bg-slate-700 border-blue-600"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        {getNotificationIcon(notification.type)}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium text-white">{notification.title}</h4>
                            <Badge className={getNotificationBadgeColor(notification.type)}>
                              {getCategoryName(notification.category)}
                            </Badge>
                            {!notification.isRead && (
                              <Badge variant="destructive" className="text-xs">
                                جديد
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-slate-300 mb-2">{notification.message}</p>
                          <p className="text-xs text-slate-400">{notification.timestamp}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {!notification.isRead && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-slate-300 hover:text-white"
                            onClick={() => markAsRead(notification.id)}
                          >
                            تحديد كمقروء
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-slate-300 hover:text-white"
                          onClick={() => deleteNotification(notification.id)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inventory">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">إشعارات المخزون</CardTitle>
              <CardDescription className="text-slate-400">إشعارات متعلقة بالمخزون والمنتجات</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredNotifications("inventory").map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 rounded-lg border ${
                      notification.isRead
                        ? "bg-slate-700/50 border-slate-600"
                        : "bg-slate-700 border-blue-600"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        {getNotificationIcon(notification.type)}
                        <div className="flex-1">
                          <h4 className="font-medium mb-1 text-white">{notification.title}</h4>
                          <p className="text-sm text-slate-300 mb-2">{notification.message}</p>
                          <p className="text-xs text-slate-400">{notification.timestamp}</p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-slate-300 hover:text-white"
                        onClick={() => deleteNotification(notification.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sales">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">إشعارات المبيعات</CardTitle>
              <CardDescription className="text-slate-400">إشعارات متعلقة بالمبيعات والطلبات</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredNotifications("sales").map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 rounded-lg border ${
                      notification.isRead
                        ? "bg-slate-700/50 border-slate-600"
                        : "bg-slate-700 border-blue-600"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        {getNotificationIcon(notification.type)}
                        <div className="flex-1">
                          <h4 className="font-medium mb-1 text-white">{notification.title}</h4>
                          <p className="text-sm text-slate-300 mb-2">{notification.message}</p>
                          <p className="text-xs text-slate-400">{notification.timestamp}</p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-slate-300 hover:text-white"
                        onClick={() => deleteNotification(notification.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="customer">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">إشعارات العملاء</CardTitle>
              <CardDescription className="text-slate-400">إشعارات متعلقة بالعملاء والتفاعلات</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredNotifications("customer").map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 rounded-lg border ${
                      notification.isRead
                        ? "bg-slate-700/50 border-slate-600"
                        : "bg-slate-700 border-blue-600"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        {getNotificationIcon(notification.type)}
                        <div className="flex-1">
                          <h4 className="font-medium mb-1 text-white">{notification.title}</h4>
                          <p className="text-sm text-slate-300 mb-2">{notification.message}</p>
                          <p className="text-xs text-slate-400">{notification.timestamp}</p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-slate-300 hover:text-white"
                        onClick={() => deleteNotification(notification.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">إعدادات الإشعارات</CardTitle>
              <CardDescription className="text-slate-400">تخصيص طريقة استلام الإشعارات</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-medium">طرق الإشعار</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {notificationSettings.soundEnabled ? (
                        <Volume2 className="h-5 w-5 text-blue-400" />
                      ) : (
                        <VolumeX className="h-5 w-5 text-slate-400" />
                      )}
                      <div>
                        <Label htmlFor="sound" className="text-white">الأصوات</Label>
                        <p className="text-sm text-slate-400">تشغيل أصوات الإشعارات</p>
                      </div>
                    </div>
                    <Switch
                      id="sound"
                      checked={notificationSettings.soundEnabled}
                      onCheckedChange={(checked) =>
                        setNotificationSettings({ ...notificationSettings, soundEnabled: checked })
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Smartphone className="h-5 w-5 text-green-400" />
                      <div>
                        <Label htmlFor="push" className="text-white">الإشعارات المنبثقة</Label>
                        <p className="text-sm text-slate-400">إشعارات على الشاشة</p>
                      </div>
                    </div>
                    <Switch
                      id="push"
                      checked={notificationSettings.pushEnabled}
                      onCheckedChange={(checked) =>
                        setNotificationSettings({ ...notificationSettings, pushEnabled: checked })
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-purple-400" />
                      <div>
                        <Label htmlFor="email" className="text-white">البريد الإلكتروني</Label>
                        <p className="text-sm text-slate-400">إرسال إشعارات عبر الإيميل</p>
                      </div>
                    </div>
                    <Switch
                      id="email"
                      checked={notificationSettings.emailEnabled}
                      onCheckedChange={(checked) =>
                        setNotificationSettings({ ...notificationSettings, emailEnabled: checked })
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <MessageSquare className="h-5 w-5 text-orange-400" />
                      <div>
                        <Label htmlFor="sms" className="text-white">الرسائل النصية</Label>
                        <p className="text-sm text-slate-400">إرسال إشعارات عبر SMS</p>
                      </div>
                    </div>
                    <Switch
                      id="sms"
                      checked={notificationSettings.smsEnabled}
                      onCheckedChange={(checked) =>
                        setNotificationSettings({ ...notificationSettings, smsEnabled: checked })
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">أنواع الإشعارات</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="lowStock" className="text-white">تنبيهات المخزون المنخفض</Label>
                      <p className="text-sm text-slate-400">عند وصول المنتج للحد الأدنى</p>
                    </div>
                    <Switch
                      id="lowStock"
                      checked={notificationSettings.lowStockAlerts}
                      onCheckedChange={(checked) =>
                        setNotificationSettings({ ...notificationSettings, lowStockAlerts: checked })
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="sales" className="text-white">تنبيهات المبيعات</Label>
                      <p className="text-sm text-slate-400">عند إتمام عمليات البيع</p>
                    </div>
                    <Switch
                      id="sales"
                      checked={notificationSettings.salesAlerts}
                      onCheckedChange={(checked) =>
                        setNotificationSettings({ ...notificationSettings, salesAlerts: checked })
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="system" className="text-white">تنبيهات النظام</Label>
                      <p className="text-sm text-slate-400">أخطاء وتحديثات النظام</p>
                    </div>
                    <Switch
                      id="system"
                      checked={notificationSettings.systemAlerts}
                      onCheckedChange={(checked) =>
                        setNotificationSettings({ ...notificationSettings, systemAlerts: checked })
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="customer" className="text-white">تنبيهات العملاء</Label>
                      <p className="text-sm text-slate-400">عملاء جدد وتفاعلات</p>
                    </div>
                    <Switch
                      id="customer"
                      checked={notificationSettings.customerAlerts}
                      onCheckedChange={(checked) =>
                        setNotificationSettings({ ...notificationSettings, customerAlerts: checked })
                      }
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
