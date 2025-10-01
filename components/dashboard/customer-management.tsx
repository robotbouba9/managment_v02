"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useSettingsStore, formatCurrency } from "@/lib/store/settings-store"
import {
  Users,
  Search,
  Plus,
  Edit,
  Trash2,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Star,
  ShoppingBag,
  TrendingUp,
  Gift,
  Eye,
  Download,
} from "lucide-react"

interface Customer {
  id: string
  name: string
  email: string
  phone: string
  address: string
  city: string
  joinDate: string
  totalPurchases: number
  totalSpent: number
  loyaltyPoints: number
  status: "active" | "inactive" | "vip"
  lastPurchase: string
  notes: string
}

interface Purchase {
  id: string
  customerId: string
  date: string
  total: number
  items: number
  status: "completed" | "pending" | "cancelled"
}

export function CustomerManagement() {
  const { currency } = useSettingsStore()
  const [customers, setCustomers] = useState<Customer[]>([
    {
      id: "1",
      name: "Ahmed Mohammed Al-Saad",
      email: "ahmed@example.com",
      phone: "0501234567",
      address: "King Fahd Road, Olaya District",
      city: "Riyadh",
      joinDate: "2023-01-15",
      totalPurchases: 25,
      totalSpent: 15750,
      loyaltyPoints: 320,
      status: "vip",
      lastPurchase: "2024-01-10",
      notes: "Premium customer, prefers modern tech products",
    },
    {
      id: "2",
      name: "Fatima Ali Al-Ahmad",
      email: "fatima@example.com",
      phone: "0507654321",
      address: "Prince Mohammed Bin Abdulaziz Road",
      city: "Jeddah",
      joinDate: "2023-03-22",
      totalPurchases: 18,
      totalSpent: 8900,
      loyaltyPoints: 180,
      status: "active",
      lastPurchase: "2024-01-08",
      notes: "Interested in accessories and home appliances",
    },
    {
      id: "3",
      name: "Mohammed Abdullah Al-Qahtani",
      email: "mohammed@example.com",
      phone: "0509876543",
      address: "Tahlia Street, Faisaliah District",
      city: "Riyadh",
      joinDate: "2023-06-10",
      totalPurchases: 12,
      totalSpent: 5200,
      loyaltyPoints: 95,
      status: "active",
      lastPurchase: "2023-12-20",
      notes: "Regular buyer, trusted customer",
    },
    {
      id: "4",
      name: "Nora Saad Al-Ghamdi",
      email: "nora@example.com",
      phone: "0551234567",
      address: "Al Malqa District, Al Urubah Road",
      city: "Riyadh",
      joinDate: "2023-08-05",
      totalPurchases: 8,
      totalSpent: 3400,
      loyaltyPoints: 65,
      status: "active",
      lastPurchase: "2024-01-05",
      notes: "New customer, needs follow-up",
    },
    {
      id: "5",
      name: "Khalid Ahmed Al-Barrak",
      email: "khalid@example.com",
      phone: "0558765432",
      address: "Prince Sultan Road",
      city: "Dammam",
      joinDate: "2022-11-30",
      totalPurchases: 3,
      totalSpent: 1200,
      loyaltyPoints: 25,
      status: "inactive",
      lastPurchase: "2023-08-15",
      notes: "Has not purchased for a long time",
    },
  ])

  const [purchases] = useState<Purchase[]>([
    { id: "1", customerId: "1", date: "2024-01-10", total: 1200, items: 3, status: "completed" },
    { id: "2", customerId: "1", date: "2024-01-05", total: 850, items: 2, status: "completed" },
    { id: "3", customerId: "2", date: "2024-01-08", total: 450, items: 1, status: "completed" },
    { id: "4", customerId: "3", date: "2023-12-20", total: 320, items: 2, status: "completed" },
    { id: "5", customerId: "4", date: "2024-01-05", total: 180, items: 1, status: "pending" },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedCity, setSelectedCity] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null)
  const [viewingCustomer, setViewingCustomer] = useState<Customer | null>(null)
  const [newCustomer, setNewCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    notes: "",
  })

  const statuses = ["all", "active", "inactive", "vip"]
  const cities = ["all", "Riyadh", "Jeddah", "Dammam", "Makkah", "Madinah"]

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm)
    const matchesStatus = selectedStatus === "all" || customer.status === selectedStatus
    const matchesCity = selectedCity === "all" || customer.city === selectedCity

    return matchesSearch && matchesStatus && matchesCity
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-600 hover:bg-green-700">Active</Badge>
      case "inactive":
        return <Badge className="bg-gray-600 hover:bg-gray-700">Inactive</Badge>
      case "vip":
        return <Badge className="bg-yellow-600 hover:bg-yellow-700">VIP</Badge>
      default:
        return <Badge variant="secondary">Undefined</Badge>
    }
  }

  const handleAddCustomer = () => {
    const customer: Customer = {
      id: Date.now().toString(),
      ...newCustomer,
      joinDate: new Date().toISOString().split("T")[0],
      totalPurchases: 0,
      totalSpent: 0,
      loyaltyPoints: 0,
      status: "active",
      lastPurchase: "",
    }

    setCustomers([...customers, customer])
    setNewCustomer({
      name: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      notes: "",
    })
    setIsAddDialogOpen(false)
  }

  const handleEditCustomer = () => {
    if (!editingCustomer) return

    const updatedCustomers = customers.map((c) => (c.id === editingCustomer.id ? editingCustomer : c))
    setCustomers(updatedCustomers)
    setEditingCustomer(null)
    setIsEditDialogOpen(false)
  }

  const handleDeleteCustomer = (id: string) => {
    setCustomers(customers.filter((c) => c.id !== id))
  }

  const getCustomerPurchases = (customerId: string) => {
    return purchases.filter((p) => p.customerId === customerId)
  }

  const totalCustomers = customers.length
  const activeCustomers = customers.filter((c) => c.status === "active").length
  const vipCustomers = customers.filter((c) => c.status === "vip").length
  const totalRevenue = customers.reduce((sum, c) => sum + c.totalSpent, 0)

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-200">إجمالي العملاء</CardTitle>
            <Users className="h-4 w-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{totalCustomers}</div>
            <p className="text-xs text-slate-400">عميل مسجل</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-200">العملاء النشطون</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-400">{activeCustomers}</div>
            <p className="text-xs text-slate-400">عميل نشط</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-200">عملاء VIP</CardTitle>
            <Star className="h-4 w-4 text-yellow-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-400">{vipCustomers}</div>
            <p className="text-xs text-slate-400">عميل مميز</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-200">إجمالي الإيرادات</CardTitle>
            <ShoppingBag className="h-4 w-4 text-purple-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-400">{formatCurrency(totalRevenue, currency)}</div>
            <p className="text-xs text-slate-400">من جميع العملاء</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <CardTitle className="text-xl text-white">إدارة العملاء</CardTitle>
              <CardDescription className="text-slate-400">
                إدارة شاملة لبيانات العملاء ومتابعة مشترياتهم ونقاط الولاء
              </CardDescription>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent">
                <Download className="h-4 w-4 mr-2" />
                تصدير
              </Button>
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    <Plus className="h-4 w-4 mr-2" />
                    إضافة عميل
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-slate-800 border-slate-700 max-w-2xl">
                  <DialogHeader>
                    <DialogTitle className="text-white">إضافة عميل جديد</DialogTitle>
                    <DialogDescription className="text-slate-400">
                      أدخل بيانات العميل الجديد لإضافته إلى قاعدة البيانات
                    </DialogDescription>
                  </DialogHeader>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-slate-200">
                        الاسم الكامل
                      </Label>
                      <Input
                        id="name"
                        value={newCustomer.name}
                        onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                        className="bg-slate-700 border-slate-600 text-white"
                        placeholder="أدخل الاسم الكامل"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-slate-200">
                        البريد الإلكتروني
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={newCustomer.email}
                        onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
                        className="bg-slate-700 border-slate-600 text-white"
                        placeholder="example@email.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-slate-200">
                        رقم الهاتف
                      </Label>
                      <Input
                        id="phone"
                        value={newCustomer.phone}
                        onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
                        className="bg-slate-700 border-slate-600 text-white"
                        placeholder="05xxxxxxxx"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="city" className="text-slate-200">
                        المدينة
                      </Label>
                      <Select
                        value={newCustomer.city}
                        onValueChange={(value) => setNewCustomer({ ...newCustomer, city: value })}
                      >
                        <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                          <SelectValue placeholder="اختر المدينة" />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-700 border-slate-600">
                          {cities.slice(1).map((city) => (
                            <SelectItem key={city} value={city} className="text-white hover:bg-slate-600">
                              {city}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="col-span-2 space-y-2">
                      <Label htmlFor="address" className="text-slate-200">
                        العنوان
                      </Label>
                      <Input
                        id="address"
                        value={newCustomer.address}
                        onChange={(e) => setNewCustomer({ ...newCustomer, address: e.target.value })}
                        className="bg-slate-700 border-slate-600 text-white"
                        placeholder="العنوان التفصيلي"
                      />
                    </div>

                    <div className="col-span-2 space-y-2">
                      <Label htmlFor="notes" className="text-slate-200">
                        ملاحظات
                      </Label>
                      <Input
                        id="notes"
                        value={newCustomer.notes}
                        onChange={(e) => setNewCustomer({ ...newCustomer, notes: e.target.value })}
                        className="bg-slate-700 border-slate-600 text-white"
                        placeholder="ملاحظات إضافية (اختياري)"
                      />
                    </div>
                  </div>

                  <DialogFooter>
                    <Button
                      variant="outline"
                      onClick={() => setIsAddDialogOpen(false)}
                      className="border-slate-600 text-slate-300"
                    >
                      إلغاء
                    </Button>
                    <Button onClick={handleAddCustomer} className="bg-blue-600 hover:bg-blue-700">
                      إضافة العميل
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
              <Input
                placeholder="البحث في العملاء..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 pr-10"
              />
            </div>

            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-full sm:w-48 bg-slate-700 border-slate-600 text-white">
                <SelectValue placeholder="جميع الحالات" />
              </SelectTrigger>
              <SelectContent className="bg-slate-700 border-slate-600">
                <SelectItem value="all" className="text-white hover:bg-slate-600">
                  جميع الحالات
                </SelectItem>
                <SelectItem value="active" className="text-white hover:bg-slate-600">
                  نشط
                </SelectItem>
                <SelectItem value="inactive" className="text-white hover:bg-slate-600">
                  غير نشط
                </SelectItem>
                <SelectItem value="vip" className="text-white hover:bg-slate-600">
                  VIP
                </SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedCity} onValueChange={setSelectedCity}>
              <SelectTrigger className="w-full sm:w-48 bg-slate-700 border-slate-600 text-white">
                <SelectValue placeholder="جميع المدن" />
              </SelectTrigger>
              <SelectContent className="bg-slate-700 border-slate-600">
                {cities.map((city) => (
                  <SelectItem key={city} value={city} className="text-white hover:bg-slate-600">
                    {city === "all" ? "جميع المدن" : city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Customers Table */}
          <div className="rounded-md border border-slate-700 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-700 hover:bg-slate-700/50">
                  <TableHead className="text-slate-200">العميل</TableHead>
                  <TableHead className="text-slate-200">المدينة</TableHead>
                  <TableHead className="text-slate-200">المشتريات</TableHead>
                  <TableHead className="text-slate-200">إجمالي الإنفاق</TableHead>
                  <TableHead className="text-slate-200">نقاط الولاء</TableHead>
                  <TableHead className="text-slate-200">الحالة</TableHead>
                  <TableHead className="text-slate-200">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCustomers.map((customer) => (
                  <TableRow key={customer.id} className="border-slate-700 hover:bg-slate-700/30">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-blue-600 text-white">{customer.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium text-white">{customer.name}</div>
                          <div className="text-sm text-slate-400 flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {customer.email}
                          </div>
                          <div className="text-sm text-slate-400 flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            {customer.phone}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-slate-300">
                        <MapPin className="h-3 w-3" />
                        {customer.city}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-white">{customer.totalPurchases}</div>
                      <div className="text-xs text-slate-400">عملية شراء</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-white">{formatCurrency(customer.totalSpent, currency)}</div>
                      <div className="text-xs text-slate-400">إجمالي</div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-yellow-400">
                        <Gift className="h-3 w-3" />
                        {customer.loyaltyPoints}
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(customer.status)}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-slate-400 hover:text-white hover:bg-slate-700"
                          onClick={() => {
                            setViewingCustomer(customer)
                            setIsViewDialogOpen(true)
                          }}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-slate-400 hover:text-white hover:bg-slate-700"
                          onClick={() => {
                            setEditingCustomer(customer)
                            setIsEditDialogOpen(true)
                          }}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-slate-400 hover:text-red-400 hover:bg-slate-700"
                          onClick={() => handleDeleteCustomer(customer.id)}
                        >
                          <Trash2 className="h-4 w-4" />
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

      {/* View Customer Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="bg-slate-800 border-slate-700 max-w-4xl">
          <DialogHeader>
            <DialogTitle className="text-white">تفاصيل العميل</DialogTitle>
            <DialogDescription className="text-slate-400">معلومات شاملة عن العميل ومشترياته</DialogDescription>
          </DialogHeader>

          {viewingCustomer && (
            <Tabs defaultValue="info" className="space-y-4">
              <TabsList className="grid w-full grid-cols-3 bg-slate-700">
                <TabsTrigger value="info" className="data-[state=active]:bg-blue-600">
                  المعلومات الأساسية
                </TabsTrigger>
                <TabsTrigger value="purchases" className="data-[state=active]:bg-blue-600">
                  المشتريات
                </TabsTrigger>
                <TabsTrigger value="loyalty" className="data-[state=active]:bg-blue-600">
                  نقاط الولاء
                </TabsTrigger>
              </TabsList>

              <TabsContent value="info" className="space-y-4">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-16 w-16">
                        <AvatarFallback className="bg-blue-600 text-white text-xl">
                          {viewingCustomer.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="text-xl font-bold text-white">{viewingCustomer.name}</h3>
                        <div className="flex items-center gap-2">
                          {getStatusBadge(viewingCustomer.status)}
                          <span className="text-slate-400">•</span>
                          <span className="text-slate-400 flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            انضم في {new Date(viewingCustomer.joinDate).toLocaleDateString("ar-SA")}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-slate-300">
                        <Mail className="h-4 w-4" />
                        <span>{viewingCustomer.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-300">
                        <Phone className="h-4 w-4" />
                        <span>{viewingCustomer.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-300">
                        <MapPin className="h-4 w-4" />
                        <span>
                          {viewingCustomer.address}, {viewingCustomer.city}
                        </span>
                      </div>
                    </div>

                    {viewingCustomer.notes && (
                      <div className="bg-slate-700 p-4 rounded-lg">
                        <h4 className="font-medium text-white mb-2">ملاحظات:</h4>
                        <p className="text-slate-300">{viewingCustomer.notes}</p>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <Card className="bg-slate-700 border-slate-600">
                      <CardContent className="p-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-400">{viewingCustomer.totalPurchases}</div>
                          <div className="text-sm text-slate-400">إجمالي المشتريات</div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-slate-700 border-slate-600">
                      <CardContent className="p-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-green-400">
                            {formatCurrency(viewingCustomer.totalSpent, currency)}
                          </div>
                          <div className="text-sm text-slate-400">إجمالي الإنفاق</div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-slate-700 border-slate-600">
                      <CardContent className="p-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-yellow-400">{viewingCustomer.loyaltyPoints}</div>
                          <div className="text-sm text-slate-400">نقطة ولاء</div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-slate-700 border-slate-600">
                      <CardContent className="p-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-purple-400">
                            {viewingCustomer.lastPurchase
                              ? new Date(viewingCustomer.lastPurchase).toLocaleDateString("ar-SA")
                              : "لا يوجد"}
                          </div>
                          <div className="text-sm text-slate-400">آخر شراء</div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="purchases" className="space-y-4">
                <div className="rounded-md border border-slate-700 overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-slate-700">
                        <TableHead className="text-slate-200">رقم الطلب</TableHead>
                        <TableHead className="text-slate-200">التاريخ</TableHead>
                        <TableHead className="text-slate-200">عدد المنتجات</TableHead>
                        <TableHead className="text-slate-200">المبلغ</TableHead>
                        <TableHead className="text-slate-200">الحالة</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {getCustomerPurchases(viewingCustomer.id).map((purchase) => (
                        <TableRow key={purchase.id} className="border-slate-700">
                          <TableCell className="text-white">#{purchase.id}</TableCell>
                          <TableCell className="text-slate-300">
                            {new Date(purchase.date).toLocaleDateString("ar-SA")}
                          </TableCell>
                          <TableCell className="text-slate-300">{purchase.items}</TableCell>
                          <TableCell className="text-green-400">{formatCurrency(purchase.total, currency)}</TableCell>
                          <TableCell>
                            <Badge
                              className={
                                purchase.status === "completed"
                                  ? "bg-green-600"
                                  : purchase.status === "pending"
                                    ? "bg-yellow-600"
                                    : "bg-red-600"
                              }
                            >
                              {purchase.status === "completed"
                                ? "مكتمل"
                                : purchase.status === "pending"
                                  ? "معلق"
                                  : "ملغي"}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>

              <TabsContent value="loyalty" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-slate-700 border-slate-600">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center gap-2">
                        <Gift className="h-5 w-5 text-yellow-400" />
                        نقاط الولاء
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-yellow-400">{viewingCustomer.loyaltyPoints}</div>
                        <div className="text-slate-400">نقطة متاحة</div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-400">التقدم نحو المستوى التالي</span>
                          <span className="text-white">{viewingCustomer.loyaltyPoints}/500</span>
                        </div>
                        <div className="w-full bg-slate-600 rounded-full h-2">
                          <div
                            className="bg-yellow-400 h-2 rounded-full"
                            style={{ width: `${(viewingCustomer.loyaltyPoints / 500) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-700 border-slate-600">
                    <CardHeader>
                      <CardTitle className="text-white">المكافآت المتاحة</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-slate-600 rounded-lg">
                        <div>
                          <div className="text-white font-medium">خصم 10%</div>
                          <div className="text-xs text-slate-400">على الطلب التالي</div>
                        </div>
                        <div className="text-yellow-400 text-sm">100 نقطة</div>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-slate-600 rounded-lg">
                        <div>
                          <div className="text-white font-medium">شحن مجاني</div>
                          <div className="text-xs text-slate-400">لمدة شهر</div>
                        </div>
                        <div className="text-yellow-400 text-sm">200 نقطة</div>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-slate-600 rounded-lg">
                        <div>
                          <div className="text-white font-medium">هدية مجانية</div>
                          <div className="text-xs text-slate-400">منتج مختار</div>
                        </div>
                        <div className="text-yellow-400 text-sm">300 نقطة</div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          )}

          <DialogFooter>
            <Button onClick={() => setIsViewDialogOpen(false)} className="bg-blue-600 hover:bg-blue-700">
              إغلاق
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Customer Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="bg-slate-800 border-slate-700 max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-white">تعديل بيانات العميل</DialogTitle>
            <DialogDescription className="text-slate-400">تعديل المعلومات الأساسية للعميل</DialogDescription>
          </DialogHeader>

          {editingCustomer && (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name" className="text-slate-200">
                  الاسم الكامل
                </Label>
                <Input
                  id="edit-name"
                  value={editingCustomer.name}
                  onChange={(e) => setEditingCustomer({ ...editingCustomer, name: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-email" className="text-slate-200">
                  البريد الإلكتروني
                </Label>
                <Input
                  id="edit-email"
                  type="email"
                  value={editingCustomer.email}
                  onChange={(e) => setEditingCustomer({ ...editingCustomer, email: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-phone" className="text-slate-200">
                  رقم الهاتف
                </Label>
                <Input
                  id="edit-phone"
                  value={editingCustomer.phone}
                  onChange={(e) => setEditingCustomer({ ...editingCustomer, phone: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-status" className="text-slate-200">
                  الحالة
                </Label>
                <Select
                  value={editingCustomer.status}
                  onValueChange={(value: "active" | "inactive" | "vip") =>
                    setEditingCustomer({ ...editingCustomer, status: value })
                  }
                >
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    <SelectItem value="active" className="text-white hover:bg-slate-600">
                      نشط
                    </SelectItem>
                    <SelectItem value="inactive" className="text-white hover:bg-slate-600">
                      غير نشط
                    </SelectItem>
                    <SelectItem value="vip" className="text-white hover:bg-slate-600">
                      VIP
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="col-span-2 space-y-2">
                <Label htmlFor="edit-address" className="text-slate-200">
                  العنوان
                </Label>
                <Input
                  id="edit-address"
                  value={editingCustomer.address}
                  onChange={(e) => setEditingCustomer({ ...editingCustomer, address: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>

              <div className="col-span-2 space-y-2">
                <Label htmlFor="edit-notes" className="text-slate-200">
                  ملاحظات
                </Label>
                <Input
                  id="edit-notes"
                  value={editingCustomer.notes}
                  onChange={(e) => setEditingCustomer({ ...editingCustomer, notes: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsEditDialogOpen(false)}
              className="border-slate-600 text-slate-300"
            >
              إلغاء
            </Button>
            <Button onClick={handleEditCustomer} className="bg-blue-600 hover:bg-blue-700">
              حفظ التغييرات
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
