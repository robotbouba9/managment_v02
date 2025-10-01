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
import { Separator } from "@/components/ui/separator"
import { ShoppingCart, Search, Plus, Minus, Trash2, CreditCard, Banknote, Receipt, Percent, Gift } from "lucide-react"
import { useSettingsStore, formatCurrency } from "@/lib/store/settings-store"

interface Product {
  id: string
  name: string
  sku: string
  price: number
  category: string
  stock: number
  image?: string
}

interface CartItem extends Product {
  quantity: number
  discount: number
}

interface Customer {
  id: string
  name: string
  phone: string
  email: string
  points: number
}

export function POSSystem() {
  const { currency } = useSettingsStore()
  const [products] = useState<Product[]>([
    {
      id: "1",
      name: "لابتوب Dell XPS 13",
      sku: "DELL-XPS-001",
      price: 4500,
      category: "إلكترونيات",
      stock: 25,
    },
    {
      id: "2",
      name: "ماوس لاسلكي Logitech",
      sku: "LOG-MX-002",
      price: 150,
      category: "إكسسوارات",
      stock: 5,
    },
    {
      id: "3",
      name: "كيبورد ميكانيكي RGB",
      sku: "KB-RGB-003",
      price: 280,
      category: "إكسسوارات",
      stock: 12,
    },
    {
      id: "4",
      name: "شاشة Samsung 27 بوصة",
      sku: "SAM-MON-004",
      price: 1200,
      category: "إلكترونيات",
      stock: 8,
    },
    {
      id: "5",
      name: "سماعات Sony WH-1000XM4",
      sku: "SONY-HP-005",
      price: 850,
      category: "صوتيات",
      stock: 15,
    },
    {
      id: "6",
      name: "كاميرا Canon EOS R5",
      sku: "CAN-CAM-006",
      price: 12000,
      category: "تصوير",
      stock: 3,
    },
  ])

  const [customers] = useState<Customer[]>([
    { id: "1", name: "أحمد محمد", phone: "0501234567", email: "ahmed@example.com", points: 150 },
    { id: "2", name: "فاطمة علي", phone: "0507654321", email: "fatima@example.com", points: 320 },
    { id: "3", name: "محمد السعد", phone: "0509876543", email: "mohammed@example.com", points: 75 },
  ])

  const [cart, setCart] = useState<CartItem[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)
  const [paymentMethod, setPaymentMethod] = useState("cash")
  const [receivedAmount, setReceivedAmount] = useState(0)
  const [globalDiscount, setGlobalDiscount] = useState(0)
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false)
  const [isReceiptDialogOpen, setIsReceiptDialogOpen] = useState(false)
  const [lastTransaction, setLastTransaction] = useState<any>(null)

  const categories = ["all", "إلكترونيات", "إكسسوارات", "صوتيات", "تصوير"]

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory
    return matchesSearch && matchesCategory && product.stock > 0
  })

  const addToCart = (product: Product) => {
    const existingItem = cart.find((item) => item.id === product.id)
    if (existingItem) {
      if (existingItem.quantity < product.stock) {
        setCart(cart.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)))
      }
    } else {
      setCart([...cart, { ...product, quantity: 1, discount: 0 }])
    }
  }

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id)
      return
    }

    const product = products.find((p) => p.id === id)
    if (product && quantity <= product.stock) {
      setCart(cart.map((item) => (item.id === id ? { ...item, quantity } : item)))
    }
  }

  const updateDiscount = (id: string, discount: number) => {
    setCart(cart.map((item) => (item.id === id ? { ...item, discount: Math.max(0, Math.min(100, discount)) } : item)))
  }

  const removeFromCart = (id: string) => {
    setCart(cart.filter((item) => item.id !== id))
  }

  const clearCart = () => {
    setCart([])
    setSelectedCustomer(null)
    setGlobalDiscount(0)
    setReceivedAmount(0)
  }

  const subtotal = cart.reduce((sum, item) => {
    const itemTotal = item.price * item.quantity
    const itemDiscount = (itemTotal * item.discount) / 100
    return sum + (itemTotal - itemDiscount)
  }, 0)

  const globalDiscountAmount = (subtotal * globalDiscount) / 100
  const total = subtotal - globalDiscountAmount
  const tax = total * 0.15 // 15% VAT
  const finalTotal = total + tax
  const change = receivedAmount - finalTotal

  const processPayment = () => {
    const transaction = {
      id: Date.now().toString(),
      items: [...cart],
      customer: selectedCustomer,
      subtotal,
      globalDiscount,
      globalDiscountAmount,
      tax,
      total: finalTotal,
      paymentMethod,
      receivedAmount,
      change,
      timestamp: new Date().toISOString(),
    }

    setLastTransaction(transaction)
    setIsPaymentDialogOpen(false)
    setIsReceiptDialogOpen(true)
    clearCart()
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-8rem)]">
      {/* Products Section */}
      <div className="lg:col-span-2 space-y-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-xl text-white flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              المنتجات
            </CardTitle>
            <CardDescription className="text-slate-400">اختر المنتجات لإضافتها إلى السلة</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Search and Filter */}
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                <Input
                  placeholder="البحث في المنتجات..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 pr-10"
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48 bg-slate-700 border-slate-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 border-slate-600">
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat} className="text-white hover:bg-slate-600">
                      {cat === "all" ? "جميع الفئات" : cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 max-h-96 overflow-y-auto">
              {filteredProducts.map((product) => (
                <Card
                  key={product.id}
                  className="bg-slate-700 border-slate-600 cursor-pointer hover:bg-slate-600 transition-colors"
                  onClick={() => addToCart(product)}
                >
                  <CardContent className="p-3">
                    <div className="space-y-2">
                      <h3 className="font-medium text-white text-sm leading-tight">{product.name}</h3>
                      <div className="flex justify-between items-center">
                        <span className="text-green-400 font-bold">{formatCurrency(product.price, currency)}</span>
                        <Badge variant="secondary" className="text-xs">
                          {product.stock}
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-400">{product.sku}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Cart Section */}
      <div className="space-y-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-xl text-white flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Receipt className="h-5 w-5" />
                السلة ({cart.length})
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearCart}
                className="text-slate-400 hover:text-red-400"
                disabled={cart.length === 0}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Customer Selection */}
            <div className="space-y-2">
              <Label className="text-slate-200">العميل</Label>
              <Select
                value={selectedCustomer?.id || "none"}
                onValueChange={(value) => {
                  const customer = customers.find((c) => c.id === value)
                  setSelectedCustomer(customer || null)
                }}
              >
                <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                  <SelectValue placeholder="اختر العميل (اختياري)" />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 border-slate-600">
                  <SelectItem value="none" className="text-white hover:bg-slate-600">
                    بدون عميل
                  </SelectItem>
                  {customers.map((customer) => (
                    <SelectItem key={customer.id} value={customer.id} className="text-white hover:bg-slate-600">
                      {customer.name} - {customer.phone}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selectedCustomer && (
                <div className="text-xs text-slate-400">النقاط المتاحة: {selectedCustomer.points} نقطة</div>
              )}
            </div>

            {/* Cart Items */}
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {cart.length === 0 ? (
                <div className="text-center text-slate-400 py-8">
                  <ShoppingCart className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>السلة فارغة</p>
                </div>
              ) : (
                cart.map((item) => (
                  <Card key={item.id} className="bg-slate-700 border-slate-600">
                    <CardContent className="p-3">
                      <div className="space-y-2">
                        <div className="flex justify-between items-start">
                          <h4 className="font-medium text-white text-sm leading-tight">{item.name}</h4>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFromCart(item.id)}
                            className="h-6 w-6 p-0 text-slate-400 hover:text-red-400"
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="h-6 w-6 p-0 text-slate-400 hover:text-white"
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="text-white text-sm w-8 text-center">{item.quantity}</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="h-6 w-6 p-0 text-slate-400 hover:text-white"
                              disabled={item.quantity >= item.stock}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          <span className="text-green-400 font-medium text-sm">
                            {formatCurrency(item.price * item.quantity, currency)}
                          </span>
                        </div>

                        {/* Item Discount */}
                        <div className="flex items-center gap-2">
                          <Percent className="h-3 w-3 text-slate-400" />
                          <Input
                            type="number"
                            placeholder="خصم %"
                            value={item.discount || ""}
                            onChange={(e) => updateDiscount(item.id, Number.parseFloat(e.target.value) || 0)}
                            className="h-6 text-xs bg-slate-600 border-slate-500 text-white"
                            min="0"
                            max="100"
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>

            {/* Global Discount */}
            {cart.length > 0 && (
              <div className="space-y-2">
                <Label className="text-slate-200">خصم إجمالي (%)</Label>
                <div className="flex items-center gap-2">
                  <Gift className="h-4 w-4 text-slate-400" />
                  <Input
                    type="number"
                    placeholder="0"
                    value={globalDiscount || ""}
                    onChange={(e) => setGlobalDiscount(Number.parseFloat(e.target.value) || 0)}
                    className="bg-slate-700 border-slate-600 text-white"
                    min="0"
                    max="100"
                  />
                </div>
              </div>
            )}

            {/* Totals */}
            {cart.length > 0 && (
              <div className="space-y-2 pt-4 border-t border-slate-600">
                <div className="flex justify-between text-slate-300">
                  <span>المجموع الفرعي:</span>
                  <span>{formatCurrency(subtotal, currency)}</span>
                </div>
                {globalDiscount > 0 && (
                  <div className="flex justify-between text-yellow-400">
                    <span>خصم إجمالي ({globalDiscount}%):</span>
                    <span>-{formatCurrency(globalDiscountAmount, currency)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-300">
                  <span>ضريبة القيمة المضافة (15%):</span>
                  <span>{formatCurrency(tax, currency)}</span>
                </div>
                <Separator className="bg-slate-600" />
                <div className="flex justify-between text-white font-bold text-lg">
                  <span>الإجمالي:</span>
                  <span>{formatCurrency(finalTotal, currency)}</span>
                </div>
              </div>
            )}

            {/* Payment Button */}
            <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
              <DialogTrigger asChild>
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white" disabled={cart.length === 0}>
                  <CreditCard className="h-4 w-4 mr-2" />
                  الدفع ({finalTotal.toLocaleString()} ر.س)
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-slate-800 border-slate-700">
                <DialogHeader>
                  <DialogTitle className="text-white">إتمام عملية الدفع</DialogTitle>
                  <DialogDescription className="text-slate-400">
                    اختر طريقة الدفع وأدخل المبلغ المستلم
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-slate-200">طريقة الدفع</Label>
                    <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                      <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-700 border-slate-600">
                        <SelectItem value="cash" className="text-white hover:bg-slate-600">
                          <div className="flex items-center gap-2">
                            <Banknote className="h-4 w-4" />
                            نقداً
                          </div>
                        </SelectItem>
                        <SelectItem value="card" className="text-white hover:bg-slate-600">
                          <div className="flex items-center gap-2">
                            <CreditCard className="h-4 w-4" />
                            بطاقة ائتمان
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {paymentMethod === "cash" && (
                    <div className="space-y-2">
                      <Label className="text-slate-200">المبلغ المستلم</Label>
                      <Input
                        type="number"
                        value={receivedAmount || ""}
                        onChange={(e) => setReceivedAmount(Number.parseFloat(e.target.value) || 0)}
                        className="bg-slate-700 border-slate-600 text-white"
                        placeholder="0.00"
                      />
                      {receivedAmount > 0 && (
                        <div className="text-sm">
                          {change >= 0 ? (
                            <span className="text-green-400">الباقي: {change.toLocaleString()} ر.س</span>
                          ) : (
                            <span className="text-red-400">المبلغ غير كافي</span>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="bg-slate-700 p-4 rounded-lg space-y-2">
                    <div className="flex justify-between text-slate-300">
                      <span>المجموع الفرعي:</span>
                      <span>{subtotal.toLocaleString()} ر.س</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>الضريبة:</span>
                      <span>{tax.toLocaleString()} ر.س</span>
                    </div>
                    <Separator className="bg-slate-600" />
                    <div className="flex justify-between text-white font-bold">
                      <span>الإجمالي:</span>
                      <span>{finalTotal.toLocaleString()} ر.س</span>
                    </div>
                  </div>
                </div>

                <DialogFooter>
                  <Button
                    variant="outline"
                    onClick={() => setIsPaymentDialogOpen(false)}
                    className="border-slate-600 text-slate-300"
                  >
                    إلغاء
                  </Button>
                  <Button
                    onClick={processPayment}
                    className="bg-green-600 hover:bg-green-700"
                    disabled={paymentMethod === "cash" && change < 0}
                  >
                    تأكيد الدفع
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>
      </div>

      {/* Receipt Dialog */}
      <Dialog open={isReceiptDialogOpen} onOpenChange={setIsReceiptDialogOpen}>
        <DialogContent className="bg-slate-800 border-slate-700 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-white text-center">فاتورة البيع</DialogTitle>
          </DialogHeader>

          {lastTransaction && (
            <div className="space-y-4 text-sm">
              <div className="text-center border-b border-slate-600 pb-4">
                <h3 className="font-bold text-white">متجر التقنية المتقدمة</h3>
                <p className="text-slate-400">الرياض، المملكة العربية السعودية</p>
                <p className="text-slate-400">هاتف: 0112345678</p>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">رقم الفاتورة:</span>
                  <span className="text-white">{lastTransaction.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">التاريخ:</span>
                  <span className="text-white">{new Date(lastTransaction.timestamp).toLocaleString("ar-SA")}</span>
                </div>
                {lastTransaction.customer && (
                  <div className="flex justify-between">
                    <span className="text-slate-400">العميل:</span>
                    <span className="text-white">{lastTransaction.customer.name}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-slate-600 pt-4">
                <Table>
                  <TableHeader>
                    <TableRow className="border-slate-600">
                      <TableHead className="text-slate-400 text-xs">المنتج</TableHead>
                      <TableHead className="text-slate-400 text-xs">الكمية</TableHead>
                      <TableHead className="text-slate-400 text-xs">السعر</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {lastTransaction.items.map((item: CartItem) => (
                      <TableRow key={item.id} className="border-slate-600">
                        <TableCell className="text-white text-xs">{item.name}</TableCell>
                        <TableCell className="text-white text-xs">{item.quantity}</TableCell>
                        <TableCell className="text-white text-xs">
                          {(item.price * item.quantity).toLocaleString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="border-t border-slate-600 pt-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">المجموع الفرعي:</span>
                  <span className="text-white">{lastTransaction.subtotal.toLocaleString()} ر.س</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">الضريبة (15%):</span>
                  <span className="text-white">{lastTransaction.tax.toLocaleString()} ر.س</span>
                </div>
                <div className="flex justify-between font-bold">
                  <span className="text-white">الإجمالي:</span>
                  <span className="text-white">{lastTransaction.total.toLocaleString()} ر.س</span>
                </div>
                {lastTransaction.paymentMethod === "cash" && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-slate-400">المبلغ المستلم:</span>
                      <span className="text-white">{lastTransaction.receivedAmount.toLocaleString()} ر.س</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">الباقي:</span>
                      <span className="text-white">{lastTransaction.change.toLocaleString()} ر.س</span>
                    </div>
                  </>
                )}
              </div>

              <div className="text-center text-slate-400 text-xs pt-4 border-t border-slate-600">
                <p>شكراً لتسوقكم معنا</p>
                <p>يرجى الاحتفاظ بالفاتورة</p>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => window.print()} className="border-slate-600 text-slate-300">
              طباعة
            </Button>
            <Button onClick={() => setIsReceiptDialogOpen(false)} className="bg-blue-600 hover:bg-blue-700">
              إغلاق
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
