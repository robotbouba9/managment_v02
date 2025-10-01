"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { useSettingsStore, formatCurrency } from "@/lib/store/settings-store"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts"
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Users,
  Download,
  RefreshCw,
  Target,
  AlertTriangle,
} from "lucide-react"

export function AnalyticsDashboard() {
  const { currency } = useSettingsStore()
  const [selectedPeriod, setSelectedPeriod] = useState("30")
  const [selectedMetric, setSelectedMetric] = useState("revenue")

  // Mock data for charts
  const salesData = [
    { name: "يناير", revenue: 45000, orders: 120, profit: 12000 },
    { name: "فبراير", revenue: 52000, orders: 145, profit: 15600 },
    { name: "مارس", revenue: 48000, orders: 132, profit: 14400 },
    { name: "أبريل", revenue: 61000, orders: 168, profit: 18300 },
    { name: "مايو", revenue: 55000, orders: 155, profit: 16500 },
    { name: "يونيو", revenue: 67000, orders: 189, profit: 20100 },
    { name: "يوليو", revenue: 72000, orders: 201, profit: 21600 },
    { name: "أغسطس", revenue: 69000, orders: 195, profit: 20700 },
    { name: "سبتمبر", revenue: 58000, orders: 162, profit: 17400 },
    { name: "أكتوبر", revenue: 63000, orders: 178, profit: 18900 },
    { name: "نوفمبر", revenue: 71000, orders: 198, profit: 21300 },
    { name: "ديسمبر", revenue: 78000, orders: 215, profit: 23400 },
  ]

  const categoryData = [
    { name: "إلكترونيات", value: 35, sales: 245000, color: "#3b82f6" },
    { name: "إكسسوارات", value: 25, sales: 175000, color: "#10b981" },
    { name: "صوتيات", value: 20, sales: 140000, color: "#f59e0b" },
    { name: "تصوير", value: 15, sales: 105000, color: "#ef4444" },
    { name: "أخرى", value: 5, sales: 35000, color: "#8b5cf6" },
  ]

  const topProducts = [
    { name: "لابتوب Dell XPS 13", sales: 45, revenue: 202500, trend: "up" },
    { name: "شاشة Samsung 27 بوصة", sales: 38, revenue: 45600, trend: "up" },
    { name: "سماعات Sony WH-1000XM4", sales: 32, revenue: 27200, trend: "down" },
    { name: "كاميرا Canon EOS R5", sales: 12, revenue: 144000, trend: "up" },
    { name: "ماوس لاسلكي Logitech", sales: 67, revenue: 10050, trend: "up" },
  ]

  const customerSegments = [
    { segment: "عملاء VIP", count: 45, percentage: 15, revenue: 180000 },
    { segment: "عملاء نشطون", count: 180, percentage: 60, revenue: 320000 },
    { segment: "عملاء جدد", count: 75, percentage: 25, revenue: 95000 },
  ]

  const inventoryAlerts = [
    { product: "كيبورد ميكانيكي RGB", stock: 2, minStock: 8, status: "critical" },
    { product: "ماوس لاسلكي Logitech", stock: 5, minStock: 15, status: "low" },
    { product: "كاميرا Canon EOS R5", stock: 3, minStock: 5, status: "low" },
  ]

  const kpiData = [
    {
      title: "إجمالي الإيرادات",
      value: "742,000",
      unit: "",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      color: "text-green-400",
    },
    {
      title: "إجمالي الطلبات",
      value: "2,058",
      unit: "طلب",
      change: "+8.2%",
      trend: "up",
      icon: ShoppingCart,
      color: "text-blue-400",
    },
    {
      title: "العملاء النشطون",
      value: "300",
      unit: "عميل",
      change: "+15.3%",
      trend: "up",
      icon: Users,
      color: "text-purple-400",
    },
    {
      title: "متوسط قيمة الطلب",
      value: "361",
      unit: "",
      change: "-2.1%",
      trend: "down",
      icon: Target,
      color: "text-yellow-400",
    },
  ]

  const formatCurrencyValue = (value: number) => formatCurrency(value, currency)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">لوحة التحليلات</h1>
          <p className="text-slate-400">تحليلات شاملة للمبيعات والأرباح والعملاء</p>
        </div>

        <div className="flex gap-2">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-32 bg-slate-700 border-slate-600 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-slate-700 border-slate-600">
              <SelectItem value="7" className="text-white hover:bg-slate-600">
                آخر 7 أيام
              </SelectItem>
              <SelectItem value="30" className="text-white hover:bg-slate-600">
                آخر 30 يوم
              </SelectItem>
              <SelectItem value="90" className="text-white hover:bg-slate-600">
                آخر 3 أشهر
              </SelectItem>
              <SelectItem value="365" className="text-white hover:bg-slate-600">
                آخر سنة
              </SelectItem>
            </SelectContent>
          </Select>

          <Button
            variant="outline"
            size="sm"
            className="border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            تحديث
          </Button>

          <Button
            variant="outline"
            size="sm"
            className="border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent"
          >
            <Download className="h-4 w-4 mr-2" />
            تصدير
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiData.map((kpi, index) => {
          const Icon = kpi.icon
          return (
            <Card key={index} className="bg-slate-800 border-slate-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-200">{kpi.title}</CardTitle>
                <Icon className={`h-4 w-4 ${kpi.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">
                   {kpi.title.includes("الإيرادات") || kpi.title.includes("متوسط") ? formatCurrencyValue(Number(kpi.value.replace(/,/g, ""))) : kpi.value}
                 </div>
                <div className="flex items-center gap-1 text-xs">
                  {kpi.trend === "up" ? (
                    <TrendingUp className="h-3 w-3 text-green-400" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-red-400" />
                  )}
                  <span className={kpi.trend === "up" ? "text-green-400" : "text-red-400"}>{kpi.change}</span>
                  <span className="text-slate-400">من الشهر الماضي</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Trend Chart */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle className="text-white">اتجاه المبيعات</CardTitle>
                <CardDescription className="text-slate-400">الإيرادات والطلبات الشهرية</CardDescription>
              </div>
              <Select value={selectedMetric} onValueChange={setSelectedMetric}>
                <SelectTrigger className="w-32 bg-slate-700 border-slate-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 border-slate-600">
                  <SelectItem value="revenue" className="text-white hover:bg-slate-600">
                    الإيرادات
                  </SelectItem>
                  <SelectItem value="orders" className="text-white hover:bg-slate-600">
                    الطلبات
                  </SelectItem>
                  <SelectItem value="profit" className="text-white hover:bg-slate-600">
                    الأرباح
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1f2937",
                    border: "1px solid #374151",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey={selectedMetric}
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Category Distribution */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">توزيع المبيعات حسب الفئة</CardTitle>
            <CardDescription className="text-slate-400">نسبة المبيعات لكل فئة منتج</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1f2937",
                    border: "1px solid #374151",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {categoryData.map((category, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: category.color }}></div>
                  <span className="text-sm text-slate-300">{category.name}</span>
                  <span className="text-sm text-slate-400">({category.value}%)</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analytics Tabs */}
      <Tabs defaultValue="products" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4 bg-slate-700">
          <TabsTrigger value="products" className="data-[state=active]:bg-blue-600">
            أفضل المنتجات
          </TabsTrigger>
          <TabsTrigger value="customers" className="data-[state=active]:bg-blue-600">
            تحليل العملاء
          </TabsTrigger>
          <TabsTrigger value="inventory" className="data-[state=active]:bg-blue-600">
            تنبيهات المخزون
          </TabsTrigger>
          <TabsTrigger value="performance" className="data-[state=active]:bg-blue-600">
            الأداء المالي
          </TabsTrigger>
        </TabsList>

        <TabsContent value="products" className="space-y-4">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">أفضل المنتجات مبيعاً</CardTitle>
              <CardDescription className="text-slate-400">المنتجات الأكثر مبيعاً وإيراداً</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topProducts.map((product, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-8 h-8 bg-blue-600 rounded-full text-white font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="font-medium text-white">{product.name}</h4>
                        <p className="text-sm text-slate-400">{product.sales} وحدة مباعة</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-green-400">{formatCurrencyValue(product.revenue)}</div>
                      <div className="flex items-center gap-1">
                        {product.trend === "up" ? (
                          <TrendingUp className="h-3 w-3 text-green-400" />
                        ) : (
                          <TrendingDown className="h-3 w-3 text-red-400" />
                        )}
                        <span className={`text-xs ${product.trend === "up" ? "text-green-400" : "text-red-400"}`}>
                          {product.trend === "up" ? "صاعد" : "هابط"}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="customers" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {customerSegments.map((segment, index) => (
              <Card key={index} className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white text-lg">{segment.segment}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-400">{segment.count}</div>
                    <div className="text-sm text-slate-400">عميل ({segment.percentage}%)</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-green-400">{formatCurrencyValue(segment.revenue)}</div>
                    <div className="text-sm text-slate-400">إجمالي الإيرادات</div>
                  </div>
                  <div className="w-full bg-slate-600 rounded-full h-2">
                    <div className="bg-blue-400 h-2 rounded-full" style={{ width: `${segment.percentage}%` }}></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="inventory" className="space-y-4">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-yellow-400" />
                تنبيهات المخزون
              </CardTitle>
              <CardDescription className="text-slate-400">المنتجات التي تحتاج إعادة تموين</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {inventoryAlerts.map((alert, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between p-4 rounded-lg border-l-4 ${
                      alert.status === "critical"
                        ? "bg-red-900/20 border-red-500"
                        : "bg-yellow-900/20 border-yellow-500"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <AlertTriangle
                        className={`h-5 w-5 ${alert.status === "critical" ? "text-red-400" : "text-yellow-400"}`}
                      />
                      <div>
                        <h4 className="font-medium text-white">{alert.product}</h4>
                        <p className="text-sm text-slate-400">
                          المخزون الحالي: {alert.stock} | الحد الأدنى: {alert.minStock}
                        </p>
                      </div>
                    </div>
                    <Badge
                      className={
                        alert.status === "critical"
                          ? "bg-red-600 hover:bg-red-700"
                          : "bg-yellow-600 hover:bg-yellow-700"
                      }
                    >
                      {alert.status === "critical" ? "حرج" : "منخفض"}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">الأداء المالي الشهري</CardTitle>
                <CardDescription className="text-slate-400">مقارنة الإيرادات والأرباح</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1f2937",
                        border: "1px solid #374151",
                        borderRadius: "8px",
                        color: "#fff",
                      }}
                    />
                    <Bar dataKey="revenue" fill="#3b82f6" name="الإيرادات" />
                    <Bar dataKey="profit" fill="#10b981" name="الأرباح" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">مؤشرات الأداء الرئيسية</CardTitle>
                <CardDescription className="text-slate-400">المقاييس المهمة للأعمال</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">هامش الربح</span>
                    <span className="text-green-400 font-bold">28.5%</span>
                  </div>
                  <div className="w-full bg-slate-600 rounded-full h-2">
                    <div className="bg-green-400 h-2 rounded-full" style={{ width: "28.5%" }}></div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">معدل دوران المخزون</span>
                    <span className="text-blue-400 font-bold">4.2x</span>
                  </div>
                  <div className="w-full bg-slate-600 rounded-full h-2">
                    <div className="bg-blue-400 h-2 rounded-full" style={{ width: "70%" }}></div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">معدل الاحتفاظ بالعملاء</span>
                    <span className="text-purple-400 font-bold">85%</span>
                  </div>
                  <div className="w-full bg-slate-600 rounded-full h-2">
                    <div className="bg-purple-400 h-2 rounded-full" style={{ width: "85%" }}></div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">نمو المبيعات الشهري</span>
                    <span className="text-yellow-400 font-bold">+12.3%</span>
                  </div>
                  <div className="w-full bg-slate-600 rounded-full h-2">
                    <div className="bg-yellow-400 h-2 rounded-full" style={{ width: "62%" }}></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
