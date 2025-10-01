"use client"

import { useState, useMemo } from "react"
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
import { Textarea } from "@/components/ui/textarea"
import { useInventoryStore } from "@/lib/store/inventory-store"
import { useSettingsStore, formatCurrency } from "@/lib/store/settings-store"
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Package,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Download,
  QrCode,
  MapPin,
} from "lucide-react"

export function InventoryManagement() {
  const { products, categories, addProduct, updateProduct, deleteProduct, getAnalytics } = useInventoryStore()
  const { currency } = useSettingsStore()

  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<any>(null)
  const [newProduct, setNewProduct] = useState({
    name: "",
    sku: "",
    category: "",
    quantity: 0,
    minStock: 0,
    price: 0,
    cost: 0,
    supplier: "",
    description: "",
    location: "",
    barcode: "",
  })

  const analytics = useMemo(() => getAnalytics(), [products])

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.supplier.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === "all" || product.category === selectedCategory
      const matchesStatus = selectedStatus === "all" || product.status === selectedStatus

      return matchesSearch && matchesCategory && matchesStatus
    })
  }, [products, searchTerm, selectedCategory, selectedStatus])

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "in-stock":
        return <Badge className="bg-green-600 hover:bg-green-700 text-white font-medium px-3 py-1">In Stock</Badge>
      case "low-stock":
        return <Badge className="bg-yellow-600 hover:bg-yellow-700 text-white font-medium px-3 py-1">Low Stock</Badge>
      case "out-of-stock":
        return <Badge className="bg-red-600 hover:bg-red-700 text-white font-medium px-3 py-1">Out of Stock</Badge>
      default:
        return <Badge variant="secondary" className="text-white font-medium px-3 py-1">Undefined</Badge>
    }
  }

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.sku || !newProduct.category) {
      alert("Please fill in all required fields")
      return
    }

    // Generate a unique barcode if not provided
    if (!newProduct.barcode) {
      newProduct.barcode = generateBarcode();
    }

    addProduct(newProduct)
    setIsAddDialogOpen(false)

    setNewProduct({
      name: "",
      sku: "",
      category: "",
      quantity: 0,
      minStock: 0,
      price: 0,
      cost: 0,
      supplier: "",
      description: "",
      location: "",
      barcode: "",
    })
    setIsAddDialogOpen(false)
  }

  const handleEditProduct = () => {
    if (!editingProduct) return

    updateProduct(editingProduct.id, editingProduct)
    setEditingProduct(null)
    setIsEditDialogOpen(false)
  }

  const handleDeleteProduct = (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      deleteProduct(id)
    }
  }

  const generateBarcode = () => {
    const prefix = "INV";
    const timestamp = Date.now().toString().slice(-8);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    const barcode = `${prefix}${timestamp}${random}`;
    setNewProduct({ ...newProduct, barcode });
    return barcode;
  }

  const exportToCSV = () => {
    if (products.length === 0) {
      alert("No products to export");
      return;
    }
    
    const headers = ["Name", "SKU", "Category", "Quantity", "Min Stock", "Price", "Cost", "Supplier", "Location"]
    const csvContent = [
      headers.join(","),
      ...filteredProducts.map((product) =>
        [
          product.name,
          product.sku,
          product.category,
          product.quantity,
          product.minStock,
          product.price,
          product.cost,
          product.supplier,
          product.location || "",
        ].join(","),
      ),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", `inventory_export_${new Date().toISOString().slice(0,10)}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-200">Total Products</CardTitle>
            <Package className="h-4 w-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{analytics.totalProducts}</div>
            <p className="text-xs text-slate-400">Products in inventory</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-200">Low Stock</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-400">{analytics.lowStockCount}</div>
            <p className="text-xs text-slate-400">Need replenishment</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-200">Out of Stock</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-400">{analytics.outOfStockCount}</div>
            <p className="text-xs text-slate-400">Not available</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-200">Inventory Value</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-400">{formatCurrency(analytics.totalValue, currency)}</div>
            <p className="text-xs text-slate-400">إجمالي التكلفة</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <CardTitle className="text-xl text-white">إدارة المخزون</CardTitle>
              <CardDescription className="text-slate-400">
                إدارة شاملة للمنتجات والمخزون مع تتبع الكميات والتنبيهات الذكية
              </CardDescription>
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                className="border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent"
                onClick={exportToCSV}
              >
                <Download className="h-4 w-4 mr-2" />
                تصدير CSV
              </Button>
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    <Plus className="h-4 w-4 mr-2" />
                    إضافة منتج
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-slate-800 border-slate-700 max-w-3xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="text-white">إضافة منتج جديد</DialogTitle>
                    <DialogDescription className="text-slate-400">
                      أدخل تفاصيل المنتج الجديد لإضافته إلى المخزون
                    </DialogDescription>
                  </DialogHeader>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-slate-200">
                        اسم المنتج *
                      </Label>
                      <Input
                        id="name"
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                        className="bg-slate-700 border-slate-600 text-white"
                        placeholder="أدخل اسم المنتج"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="sku" className="text-slate-200">
                        رمز المنتج (SKU) *
                      </Label>
                      <Input
                        id="sku"
                        value={newProduct.sku}
                        onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })}
                        className="bg-slate-700 border-slate-600 text-white"
                        placeholder="PRD-001"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="category" className="text-slate-200">
                        الفئة *
                      </Label>
                      <Select
                        value={newProduct.category}
                        onValueChange={(value) => setNewProduct({ ...newProduct, category: value })}
                      >
                        <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                          <SelectValue placeholder="اختر الفئة" />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-700 border-slate-600">
                          {categories.map((cat) => (
                            <SelectItem key={cat.id} value={cat.name} className="text-white hover:bg-slate-600">
                              {cat.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="supplier" className="text-slate-200">
                        المورد
                      </Label>
                      <Input
                        id="supplier"
                        value={newProduct.supplier}
                        onChange={(e) => setNewProduct({ ...newProduct, supplier: e.target.value })}
                        className="bg-slate-700 border-slate-600 text-white"
                        placeholder="اسم المورد"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="quantity" className="text-slate-200">
                        الكمية
                      </Label>
                      <Input
                        id="quantity"
                        type="number"
                        value={newProduct.quantity}
                        onChange={(e) =>
                          setNewProduct({ ...newProduct, quantity: Number.parseInt(e.target.value) || 0 })
                        }
                        className="bg-slate-700 border-slate-600 text-white"
                        placeholder="0"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="minStock" className="text-slate-200">
                        الحد الأدنى
                      </Label>
                      <Input
                        id="minStock"
                        type="number"
                        value={newProduct.minStock}
                        onChange={(e) =>
                          setNewProduct({ ...newProduct, minStock: Number.parseInt(e.target.value) || 0 })
                        }
                        className="bg-slate-700 border-slate-600 text-white"
                        placeholder="0"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cost" className="text-slate-200">
                        سعر التكلفة
                      </Label>
                      <Input
                        id="cost"
                        type="number"
                        step="0.01"
                        value={newProduct.cost}
                        onChange={(e) => setNewProduct({ ...newProduct, cost: Number.parseFloat(e.target.value) || 0 })}
                        className="bg-slate-700 border-slate-600 text-white"
                        placeholder="0.00"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="price" className="text-slate-200">
                        سعر البيع
                      </Label>
                      <Input
                        id="price"
                        type="number"
                        step="0.01"
                        value={newProduct.price}
                        onChange={(e) =>
                          setNewProduct({ ...newProduct, price: Number.parseFloat(e.target.value) || 0 })
                        }
                        className="bg-slate-700 border-slate-600 text-white"
                        placeholder="0.00"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location" className="text-slate-200">
                        الموقع في المخزن
                      </Label>
                      <Input
                        id="location"
                        value={newProduct.location}
                        onChange={(e) => setNewProduct({ ...newProduct, location: e.target.value })}
                        className="bg-slate-700 border-slate-600 text-white"
                        placeholder="A1-B2"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="barcode" className="text-slate-200">
                        الباركود
                      </Label>
                      <div className="flex gap-2">
                        <Input
                          id="barcode"
                          value={newProduct.barcode}
                          onChange={(e) => setNewProduct({ ...newProduct, barcode: e.target.value })}
                          className="bg-slate-700 border-slate-600 text-white flex-1"
                          placeholder="1234567890123"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={generateBarcode}
                          className="border-slate-600 text-slate-300 bg-transparent"
                        >
                          <QrCode className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="col-span-2 space-y-2">
                      <Label htmlFor="description" className="text-slate-200">
                        الوصف
                      </Label>
                      <Textarea
                        id="description"
                        value={newProduct.description}
                        onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                        className="bg-slate-700 border-slate-600 text-white"
                        placeholder="وصف المنتج..."
                        rows={3}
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
                    <Button onClick={handleAddProduct} className="bg-blue-600 hover:bg-blue-700">
                      إضافة المنتج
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
                placeholder="البحث في المنتجات..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 pr-10"
              />
            </div>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full sm:w-48 bg-slate-700 border-slate-600 text-white">
                <SelectValue placeholder="جميع الفئات" />
              </SelectTrigger>
              <SelectContent className="bg-slate-700 border-slate-600">
                <SelectItem value="all" className="text-white hover:bg-slate-600">
                  جميع الفئات
                </SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.name} className="text-white hover:bg-slate-600">
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-full sm:w-48 bg-slate-700 border-slate-600 text-white">
                <SelectValue placeholder="جميع الحالات" />
              </SelectTrigger>
              <SelectContent className="bg-slate-700 border-slate-600">
                <SelectItem value="all" className="text-white hover:bg-slate-600">
                  جميع الحالات
                </SelectItem>
                <SelectItem value="in-stock" className="text-white hover:bg-slate-600">
                  متوفر
                </SelectItem>
                <SelectItem value="low-stock" className="text-white hover:bg-slate-600">
                  مخزون منخفض
                </SelectItem>
                <SelectItem value="out-of-stock" className="text-white hover:bg-slate-600">
                  نفد المخزون
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Products Table */}
          <div className="rounded-md border border-slate-700 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-700 bg-slate-800/60">
                  <TableHead className="text-slate-200">المنتج</TableHead>
                  <TableHead className="text-slate-200">الفئة</TableHead>
                  <TableHead className="text-slate-200">الكمية</TableHead>
                  <TableHead className="text-slate-200">الحالة</TableHead>
                  <TableHead className="text-slate-200">السعر</TableHead>
                  <TableHead className="text-slate-200">المورد</TableHead>
                  <TableHead className="text-slate-200">الموقع</TableHead>
                  <TableHead className="text-slate-200">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.map((product, index) => (
                  <TableRow
                    key={product.id}
                    className={`border-slate-700 ${index % 2 === 0 ? "bg-slate-800/20" : "bg-transparent"} hover:bg-slate-700/30`}
                  >
                    <TableCell>
                      <div>
                        <div className="font-medium text-white">{product.name}</div>
                        <div className="text-sm text-slate-400">{product.sku}</div>
                        {product.barcode && (
                          <div className="text-xs text-slate-500 flex items-center gap-1">
                            <QrCode className="h-3 w-3" />
                            {product.barcode}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-slate-300">{product.category}</TableCell>
                    <TableCell>
                      <div className="text-white">
                        {product.quantity}
                        {product.quantity <= product.minStock && (
                          <AlertTriangle className="inline h-4 w-4 text-yellow-400 mr-1" />
                        )}
                      </div>
                      <div className="text-xs text-slate-400">الحد الأدنى: {product.minStock}</div>
                    </TableCell>
                    <TableCell>{getStatusBadge(product.status)}</TableCell>
                    <TableCell>
                      <div className="text-white">{formatCurrency(product.price, currency)}</div>
                      <div className="text-xs text-slate-400">التكلفة: {formatCurrency(product.cost, currency)}</div>
                    </TableCell>
                    <TableCell className="text-slate-300">{product.supplier}</TableCell>
                    <TableCell className="text-slate-300">
                      {product.location && (
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {product.location}
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-slate-400 hover:text-white hover:bg-slate-700"
                          onClick={() => {
                            setEditingProduct(product)
                            setIsEditDialogOpen(true)
                          }}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-slate-400 hover:text-red-400 hover:bg-slate-700"
                          onClick={() => handleDeleteProduct(product.id)}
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

          {filteredProducts.length === 0 && (
            <div className="text-center py-8 text-slate-400">لا توجد منتجات تطابق معايير البحث</div>
          )}
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="bg-slate-800 border-slate-700 max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-white">تعديل المنتج</DialogTitle>
            <DialogDescription className="text-slate-400">تعديل تفاصيل المنتج المحدد</DialogDescription>
          </DialogHeader>

          {editingProduct && (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name" className="text-slate-200">
                  اسم المنتج
                </Label>
                <Input
                  id="edit-name"
                  value={editingProduct.name}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-sku" className="text-slate-200">
                  رمز المنتج
                </Label>
                <Input
                  id="edit-sku"
                  value={editingProduct.sku}
                  onChange={(e) => setEditingProduct({ ...editingProduct, sku: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-quantity" className="text-slate-200">
                  الكمية
                </Label>
                <Input
                  id="edit-quantity"
                  type="number"
                  value={editingProduct.quantity}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, quantity: Number.parseInt(e.target.value) || 0 })
                  }
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-minStock" className="text-slate-200">
                  الحد الأدنى
                </Label>
                <Input
                  id="edit-minStock"
                  type="number"
                  value={editingProduct.minStock}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, minStock: Number.parseInt(e.target.value) || 0 })
                  }
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-price" className="text-slate-200">
                  سعر البيع
                </Label>
                <Input
                  id="edit-price"
                  type="number"
                  value={editingProduct.price}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, price: Number.parseFloat(e.target.value) || 0 })
                  }
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-cost" className="text-slate-200">
                  سعر التكلفة
                </Label>
                <Input
                  id="edit-cost"
                  type="number"
                  value={editingProduct.cost}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, cost: Number.parseFloat(e.target.value) || 0 })
                  }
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
            <Button onClick={handleEditProduct} className="bg-blue-600 hover:bg-blue-700">
              حفظ التغييرات
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
