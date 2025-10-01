"use client"

import { useMemo, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  ShoppingCart,
  CreditCard,
  Banknote,
  QrCode,
  Percent,
  Users,
  Printer,
  Smartphone,
  Wifi,
  WifiOff,
  CheckCircle,
  Clock,
  Plus,
  Minus,
  Trash2,
  Calculator,
} from "lucide-react"
import { useInventoryStore } from "@/lib/store/inventory-store"
import { useSettingsStore, formatCurrency } from "@/lib/store/settings-store"

// Mock data for advanced POS
const products = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    price: 4500,
    category: "الهواتف الذكية",
    stock: 15,
    barcode: "123456789012",
    image: "/iphone-15-pro-hands.png",
  },
  {
    id: 2,
    name: "قميص قطني أزرق",
    price: 120,
    category: "الملابس",
    stock: 50,
    barcode: "123456789013",
    image: "/cotton-shirt.png",
  },
  {
    id: 3,
    name: "سماعات لاسلكية",
    price: 350,
    category: "الإلكترونيات",
    stock: 25,
    barcode: "123456789014",
    image: "/wireless-headphones.png",
  },
  {
    id: 4,
    name: "ساعة ذكية",
    price: 800,
    category: "الإلكترونيات",
    stock: 12,
    barcode: "123456789015",
    image: "/smartwatch-lifestyle.png",
  },
]

const categories = [
  "الكل",
  ...Array.from(new Set(products.map((p) => p.category))),
]

const customers = [
  { id: 1, name: "أحمد محمد", phone: "0501234567", points: 150, tier: "ذهبي" },
  { id: 2, name: "فاطمة علي", phone: "0507654321", points: 89, tier: "فضي" },
  { id: 3, name: "محمد سالم", phone: "0509876543", points: 45, tier: "برونزي" },
]

const paymentMethods = [
  { id: "cash", name: "نقداً", icon: Banknote, color: "bg-green-600" },
  { id: "card", name: "بطاقة ائتمان", icon: CreditCard, color: "bg-blue-600" },
  { id: "digital", name: "محفظة رقمية", icon: Smartphone, color: "bg-purple-600" },
  { id: "qr", name: "رمز QR", icon: QrCode, color: "bg-orange-600" },
]

export function AdvancedPOS() {
  const { addSale } = useInventoryStore()
  const { currency } = useSettingsStore()
  const [cart, setCart] = useState([])
  const [selectedCustomer, setSelectedCustomer] = useState(null)
  const [discount, setDiscount] = useState({ type: "none", value: 0 })
  const [paymentMethod, setPaymentMethod] = useState("cash")
  const [isProcessing, setIsProcessing] = useState(false)
  const [isOnline, setIsOnline] = useState(true)
  const [barcodeInput, setBarcodeInput] = useState("")
  const [splitPayment, setSplitPayment] = useState(false)
  const [paymentSplit, setPaymentSplit] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("الكل")
  const [cashReceived, setCashReceived] = useState<number | "">("")

  // Calculate totals
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const discountAmount = discount.type === "percentage" ? (subtotal * discount.value) / 100 : discount.value
  const tax = (subtotal - discountAmount) * 0.15 // 15% VAT
  const total = subtotal - discountAmount + tax
  const change = typeof cashReceived === "number" ? cashReceived - total : 0

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.barcode.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === "الكل" || p.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [searchTerm, selectedCategory])

  // Add item to cart
  const addToCart = (product) => {
    const existingItem = cart.find((item) => item.id === product.id)
    if (existingItem) {
      setCart(cart.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)))
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  // Update quantity
  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      setCart(cart.filter((item) => item.id !== id))
    } else {
      setCart(cart.map((item) => (item.id === id ? { ...item, quantity } : item)))
    }
  }

  // Process payment
  const processPayment = async () => {
    setIsProcessing(true)
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Clear cart and reset
    setCart([])
    setSelectedCustomer(null)
    setDiscount({ type: "none", value: 0 })
    setSplitPayment(false)
    setPaymentSplit([])
    setIsProcessing(false)

    // Record sales per item
    cart.forEach((item: any) => {
      addSale({
        productId: String(item.id),
        productName: item.name,
        quantity: item.quantity,
        unitPrice: item.price,
        totalPrice: item.price * item.quantity,
        paymentMethod: paymentMethod === "cash" ? "cash" : paymentMethod === "card" ? "card" : "transfer",
        status: "completed",
      })
    })

    // Show success message
    alert("تم إتمام البيع بنجاح!")
    // navigate to sales page if parent passed handler
    if (typeof window !== "undefined") {
      const event = new CustomEvent("navigate", { detail: { tab: "sales" } })
      window.dispatchEvent(event)
    }
  }

  // Handle barcode scan
  const handleBarcodeInput = (e) => {
    if (e.key === "Enter") {
      const product = products.find((p) => p.barcode === barcodeInput)
      if (product) {
        addToCart(product)
        setBarcodeInput("")
      } else {
        alert("المنتج غير موجود")
      }
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-screen max-h-screen overflow-hidden">
      {/* Products Section */}
      <div className="lg:col-span-2 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/10 rounded-lg">
              <ShoppingCart className="h-6 w-6 text-blue-500" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">نقطة البيع المتقدمة</h1>
              <div className="flex items-center gap-2">
                {isOnline ? (
                  <>
                    <Wifi className="h-4 w-4 text-green-500" />
                    <span className="text-green-500 text-sm">متصل</span>
                  </>
                ) : (
                  <>
                    <WifiOff className="h-4 w-4 text-red-500" />
                    <span className="text-red-500 text-sm">غير متصل</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Barcode Scanner */}
          <div className="flex items-center gap-2">
            <Input
              placeholder="امسح الباركود أو اكتبه..."
              value={barcodeInput}
              onChange={(e) => setBarcodeInput(e.target.value)}
              onKeyPress={handleBarcodeInput}
              className="w-48 bg-gray-800 border-gray-600"
            />
            <Button size="sm" variant="outline" className="border-gray-600 bg-transparent">
              <QrCode className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Search + Filters */}
        <div className="flex items-center gap-3 mb-2">
          <Input
            placeholder="ابحث باسم المنتج أو الباركود..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-gray-800 border-gray-600 text-white placeholder:text-gray-400"
          />
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-48 bg-gray-800 border-gray-600 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-gray-800 border-gray-600">
              {categories.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 overflow-y-auto max-h-[calc(100vh-200px)]">
          {filteredProducts.map((product) => (
            <Card
              key={product.id}
              className="bg-gray-800 border-gray-700 cursor-pointer hover:bg-gray-700 transition-colors"
              onClick={() => addToCart(product)}
            >
              <CardContent className="p-4">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-24 object-cover rounded-lg mb-3"
                />
                <h3 className="font-medium text-white text-sm mb-1 line-clamp-2">{product.name}</h3>
                <p className="text-blue-400 font-bold">{product.price} ريال</p>
                <div className="flex items-center justify-between mt-2">
                  <Badge variant="outline" className="text-xs">
                    {product.stock} متوفر
                  </Badge>
                  <Button size="sm" className="h-6 w-6 p-0">
                    <Plus className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Cart and Checkout Section */}
      <div className="space-y-4 max-h-screen overflow-y-auto">
        {/* Customer Selection */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-white flex items-center gap-2">
              <Users className="h-5 w-5 text-purple-500" />
              العميل
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Select
              value={selectedCustomer?.id?.toString() || "none"}
              onValueChange={(value) => {
                if (value === "none") {
                  setSelectedCustomer(null)
                } else {
                  setSelectedCustomer(customers.find((c) => c.id.toString() === value))
                }
              }}
            >
              <SelectTrigger className="bg-gray-700 border-gray-600">
                <SelectValue placeholder="اختر العميل" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-600">
                <SelectItem value="none">بدون عميل</SelectItem>
                {customers.map((customer) => (
                  <SelectItem key={customer.id} value={customer.id.toString()}>
                    <div className="flex items-center justify-between w-full">
                      <span>{customer.name}</span>
                      <Badge variant="outline" className="ml-2">
                        {customer.points} نقطة
                      </Badge>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {selectedCustomer && (
              <div className="mt-2 p-2 bg-gray-700 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">{selectedCustomer.name}</span>
                  <Badge
                    className={
                      selectedCustomer.tier === "ذهبي"
                        ? "bg-yellow-600"
                        : selectedCustomer.tier === "فضي"
                          ? "bg-gray-600"
                          : "bg-orange-600"
                    }
                  >
                    {selectedCustomer.tier}
                  </Badge>
                </div>
                <div className="text-xs text-gray-400 mt-1">{selectedCustomer.points} نقطة متاحة</div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Cart Items */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-white flex items-center justify-between">
              <span className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5 text-blue-500" />
                السلة ({cart.length})
              </span>
              {cart.length > 0 && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setCart([])}
                  className="border-gray-600 text-gray-400 hover:bg-gray-700"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {cart.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <ShoppingCart className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>السلة فارغة</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 p-2 bg-gray-700 rounded-lg">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-white text-sm truncate">{item.name}</h4>
                      <p className="text-blue-400 text-sm">{item.price} ريال</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-6 w-6 p-0 border-gray-600 bg-transparent"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="text-white text-sm w-8 text-center">{item.quantity}</span>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-6 w-6 p-0 border-gray-600 bg-transparent"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Discount Section */}
        {cart.length > 0 && (
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-white flex items-center gap-2">
                <Percent className="h-5 w-5 text-green-500" />
                الخصم
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 mb-3">
                <Button
                  size="sm"
                  variant={discount.type === "none" ? "default" : "outline"}
                  onClick={() => setDiscount({ type: "none", value: 0 })}
                  className="flex-1"
                >
                  بدون خصم
                </Button>
                <Button
                  size="sm"
                  variant={discount.type === "percentage" ? "default" : "outline"}
                  onClick={() => setDiscount({ type: "percentage", value: 10 })}
                  className="flex-1"
                >
                  نسبة مئوية
                </Button>
                <Button
                  size="sm"
                  variant={discount.type === "fixed" ? "default" : "outline"}
                  onClick={() => setDiscount({ type: "fixed", value: 50 })}
                  className="flex-1"
                >
                  مبلغ ثابت
                </Button>
              </div>
              {discount.type !== "none" && (
                <Input
                  type="number"
                  placeholder={discount.type === "percentage" ? "النسبة %" : "المبلغ بالريال"}
                  value={discount.value}
                  onChange={(e) => setDiscount({ ...discount, value: Number.parseFloat(e.target.value) || 0 })}
                  className="bg-gray-700 border-gray-600"
                />
              )}
            </CardContent>
          </Card>
        )}

        {/* Payment Summary */}
        {cart.length > 0 && (
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-white flex items-center gap-2">
                <Calculator className="h-5 w-5 text-orange-500" />
                ملخص الدفع
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-300">
                  <span>المجموع الفرعي:</span>
                  <span>{formatCurrency(subtotal, currency)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-green-500">
                    <span>الخصم:</span>
                  <span>-{formatCurrency(discountAmount, currency)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-300">
                  <span>ضريبة القيمة المضافة (15%):</span>
                  <span>{formatCurrency(tax, currency)}</span>
                </div>
                <Separator className="bg-gray-600" />
                <div className="flex justify-between text-white font-bold text-lg">
                  <span>الإجمالي:</span>
                  <span>{formatCurrency(total, currency)}</span>
                </div>
              </div>

              {/* Cash calculator */}
              {paymentMethod === "cash" && (
                <div className="mt-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      placeholder="المبلغ المستلم"
                      value={cashReceived === "" ? "" : cashReceived}
                      onChange={(e) => setCashReceived(Number.parseFloat(e.target.value) || "")}
                      className="bg-gray-700 border-gray-600 text-white"
                    />
                  </div>
                  {cashReceived !== "" && (
                    <div className="text-sm">
                      {change >= 0 ? (
                        <span className="text-green-400">الباقي: {formatCurrency(change, currency)}</span>
                      ) : (
                        <span className="text-red-400">المبلغ غير كافي</span>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Payment Methods */}
              <div className="mt-4 space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  {paymentMethods.map((method) => {
                    const Icon = method.icon
                    return (
                      <Button
                        key={method.id}
                        variant={paymentMethod === method.id ? "default" : "outline"}
                        className={`${paymentMethod === method.id ? method.color : "border-gray-600"} flex items-center gap-2`}
                        onClick={() => setPaymentMethod(method.id)}
                      >
                        <Icon className="h-4 w-4" />
                        <span className="text-xs">{method.name}</span>
                      </Button>
                    )
                  })}
                </div>

                {/* Split Payment Option */}
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full border-gray-600 bg-transparent"
                  onClick={() => setSplitPayment(!splitPayment)}
                >
                  <CreditCard className="h-4 w-4 mr-2" />
                  دفع مقسم
                </Button>

                {/* Process Payment */}
                <Button
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3"
                  onClick={processPayment}
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <Clock className="h-4 w-4 mr-2 animate-spin" />
                      جاري المعالجة...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      إتمام البيع ({total.toFixed(2)} ريال)
                    </>
                  )}
                </Button>

                {/* Print Receipt */}
                <Button
                  variant="outline"
                  className="w-full border-gray-600 bg-transparent"
                  disabled={cart.length === 0}
                >
                  <Printer className="h-4 w-4 mr-2" />
                  طباعة الفاتورة
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
