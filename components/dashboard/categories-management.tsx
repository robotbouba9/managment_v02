"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Edit, Trash2, Search, Tag, Package, Smartphone, Shirt, Home, Car, Book, Gamepad2 } from "lucide-react"

interface Category {
  id: string
  name: string
  nameEn: string
  description: string
  parentId?: string
  icon: string
  color: string
  productsCount: number
  isActive: boolean
  createdAt: string
}

const mockCategories: Category[] = [
  {
    id: "1",
    name: "الهواتف الذكية",
    nameEn: "Smartphones",
    description: "جميع أنواع الهواتف الذكية والأجهزة اللوحية",
    icon: "Smartphone",
    color: "blue",
    productsCount: 45,
    isActive: true,
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    name: "الملابس",
    nameEn: "Clothing",
    description: "ملابس رجالية ونسائية وأطفال",
    icon: "Shirt",
    color: "purple",
    productsCount: 128,
    isActive: true,
    createdAt: "2024-01-10",
  },
  {
    id: "3",
    name: "الأجهزة المنزلية",
    nameEn: "Home Appliances",
    description: "أجهزة كهربائية ومنزلية",
    icon: "Home",
    color: "green",
    productsCount: 67,
    isActive: true,
    createdAt: "2024-01-08",
  },
  {
    id: "4",
    name: "السيارات",
    nameEn: "Automotive",
    description: "قطع غيار وإكسسوارات السيارات",
    icon: "Car",
    color: "red",
    productsCount: 89,
    isActive: true,
    createdAt: "2024-01-05",
  },
  {
    id: "5",
    name: "الكتب",
    nameEn: "Books",
    description: "كتب تعليمية وثقافية وروايات",
    icon: "Book",
    color: "orange",
    productsCount: 234,
    isActive: true,
    createdAt: "2024-01-03",
  },
  {
    id: "6",
    name: "الألعاب",
    nameEn: "Games",
    description: "ألعاب فيديو وألعاب أطفال",
    icon: "Gamepad2",
    color: "pink",
    productsCount: 156,
    isActive: false,
    createdAt: "2024-01-01",
  },
]

const iconOptions = [
  { value: "Smartphone", label: "هاتف", icon: Smartphone },
  { value: "Shirt", label: "ملابس", icon: Shirt },
  { value: "Home", label: "منزل", icon: Home },
  { value: "Car", label: "سيارة", icon: Car },
  { value: "Book", label: "كتاب", icon: Book },
  { value: "Gamepad2", label: "ألعاب", icon: Gamepad2 },
  { value: "Package", label: "صندوق", icon: Package },
  { value: "Tag", label: "علامة", icon: Tag },
]

const colorOptions = [
  { value: "blue", label: "أزرق", class: "bg-blue-500" },
  { value: "purple", label: "بنفسجي", class: "bg-purple-500" },
  { value: "green", label: "أخضر", class: "bg-green-500" },
  { value: "red", label: "أحمر", class: "bg-red-500" },
  { value: "orange", label: "برتقالي", class: "bg-orange-500" },
  { value: "pink", label: "وردي", class: "bg-pink-500" },
  { value: "yellow", label: "أصفر", class: "bg-yellow-500" },
  { value: "indigo", label: "نيلي", class: "bg-indigo-500" },
]

export function CategoriesManagement() {
  const [categories, setCategories] = useState<Category[]>(mockCategories)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [newCategory, setNewCategory] = useState({
    name: "",
    nameEn: "",
    description: "",
    parentId: "",
    icon: "Package",
    color: "blue",
    isActive: true,
  })

  const filteredCategories = categories.filter(
    (category) =>
      category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      category.nameEn.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddCategory = () => {
    const category: Category = {
      id: Date.now().toString(),
      ...newCategory,
      productsCount: 0,
      createdAt: new Date().toISOString().split("T")[0],
    }
    setCategories([...categories, category])
    setNewCategory({
      name: "",
      nameEn: "",
      description: "",
      parentId: "",
      icon: "Package",
      color: "blue",
      isActive: true,
    })
    setIsAddDialogOpen(false)
  }

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category)
    setNewCategory({
      name: category.name,
      nameEn: category.nameEn,
      description: category.description,
      parentId: category.parentId || "",
      icon: category.icon,
      color: category.color,
      isActive: category.isActive,
    })
  }

  const handleUpdateCategory = () => {
    if (editingCategory) {
      setCategories(categories.map((cat) => (cat.id === editingCategory.id ? { ...cat, ...newCategory } : cat)))
      setEditingCategory(null)
      setNewCategory({
        name: "",
        nameEn: "",
        description: "",
        parentId: "",
        icon: "Package",
        color: "blue",
        isActive: true,
      })
    }
  }

  const handleDeleteCategory = (id: string) => {
    setCategories(categories.filter((cat) => cat.id !== id))
  }

  const getIconComponent = (iconName: string) => {
    const iconOption = iconOptions.find((opt) => opt.value === iconName)
    return iconOption ? iconOption.icon : Package
  }

  const getColorClass = (color: string) => {
    const colorOption = colorOptions.find((opt) => opt.value === color)
    return colorOption ? colorOption.class : "bg-blue-500"
  }

  const totalCategories = categories.length
  const activeCategories = categories.filter((cat) => cat.isActive).length
  const totalProducts = categories.reduce((sum, cat) => sum + cat.productsCount, 0)

  return (
    <div className="space-y-6 text-white">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center">
              <Tag className="h-8 w-8 text-blue-400" />
              <div className="mr-4">
                <p className="text-sm font-medium text-slate-400">إجمالي الفئات</p>
                <p className="text-2xl font-bold text-white">{totalCategories}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center">
              <Tag className="h-8 w-8 text-green-400" />
              <div className="mr-4">
                <p className="text-sm font-medium text-slate-400">الفئات النشطة</p>
                <p className="text-2xl font-bold text-white">{activeCategories}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center">
              <Package className="h-8 w-8 text-purple-400" />
              <div className="mr-4">
                <p className="text-sm font-medium text-slate-400">إجمالي المنتجات</p>
                <p className="text-2xl font-bold text-white">{totalProducts}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center">
              <Tag className="h-8 w-8 text-orange-400" />
              <div className="mr-4">
                <p className="text-sm font-medium text-slate-400">متوسط المنتجات</p>
                <p className="text-2xl font-bold text-white">{Math.round(totalProducts / totalCategories)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Categories Management */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-white">إدارة فئات المنتجات</CardTitle>
              <CardDescription className="text-slate-400">إضافة وتعديل وحذف فئات المنتجات</CardDescription>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 ml-2" />
                  إضافة فئة جديدة
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md bg-slate-800 border-slate-700">
                <DialogHeader>
                  <DialogTitle className="text-white">إضافة فئة جديدة</DialogTitle>
                  <DialogDescription className="text-slate-400">أضف فئة جديدة لتنظيم منتجاتك بشكل أفضل</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name" className="text-white">اسم الفئة (عربي)</Label>
                    <Input
                      id="name"
                      value={newCategory.name}
                      onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                      placeholder="مثال: الهواتف الذكية"
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="nameEn" className="text-white">اسم الفئة (إنجليزي)</Label>
                    <Input
                      id="nameEn"
                      value={newCategory.nameEn}
                      onChange={(e) => setNewCategory({ ...newCategory, nameEn: e.target.value })}
                      placeholder="Example: Smartphones"
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="description" className="text-white">الوصف</Label>
                    <Textarea
                      id="description"
                      value={newCategory.description}
                      onChange={(e) => setNewCategory({ ...newCategory, description: e.target.value })}
                      placeholder="وصف مختصر للفئة..."
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="icon" className="text-white">الأيقونة</Label>
                    <Select
                      value={newCategory.icon}
                      onValueChange={(value) => setNewCategory({ ...newCategory, icon: value })}
                    >
                      <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-800 border-slate-700">
                        {iconOptions.map((option) => {
                          const Icon = option.icon
                          return (
                            <SelectItem key={option.value} value={option.value}>
                              <div className="flex items-center gap-2">
                                <Icon className="h-4 w-4" />
                                {option.label}
                              </div>
                            </SelectItem>
                          )
                        })}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="color" className="text-white">اللون</Label>
                    <Select
                      value={newCategory.color}
                      onValueChange={(value) => setNewCategory({ ...newCategory, color: value })}
                    >
                      <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-800 border-slate-700">
                        {colorOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            <div className="flex items-center gap-2">
                              <div className={`w-4 h-4 rounded-full ${option.class}`} />
                              {option.label}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)} className="border-slate-600 text-slate-300">
                    إلغاء
                  </Button>
                  <Button onClick={handleAddCategory} className="bg-blue-600 hover:bg-blue-700">إضافة الفئة</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <Search className="h-4 w-4 text-slate-400" />
            <Input
              placeholder="البحث في الفئات..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
            />
          </div>
          <div className="rounded-md border border-slate-700 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="border-slate-700 hover:bg-slate-700/50">
                <TableHead className="text-slate-200">الفئة</TableHead>
                <TableHead className="text-slate-200">الوصف</TableHead>
                <TableHead className="text-slate-200">عدد المنتجات</TableHead>
                <TableHead className="text-slate-200">الحالة</TableHead>
                <TableHead className="text-slate-200">تاريخ الإنشاء</TableHead>
                <TableHead className="text-slate-200">الإجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCategories.map((category) => {
                const Icon = getIconComponent(category.icon)
                return (
                  <TableRow key={category.id} className="border-slate-700 hover:bg-slate-700/30">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${getColorClass(category.color)}`}>
                          <Icon className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <div className="font-medium text-white">{category.name}</div>
                          <div className="text-sm text-slate-400">{category.nameEn}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="max-w-xs">
                      <p className="text-sm text-slate-300 truncate">{category.description}</p>
                    </TableCell>
                    <TableCell>
                      <Badge>{category.productsCount}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={category.isActive ? "default" : "secondary"}>
                        {category.isActive ? "نشط" : "غير نشط"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-slate-300">{category.createdAt}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" className="text-slate-300 hover:text-white" onClick={() => handleEditCategory(category)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteCategory(category.id)}
                          className="text-red-400 hover:text-red-300"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
          </div>
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={!!editingCategory} onOpenChange={() => setEditingCategory(null)}>
        <DialogContent className="max-w-md bg-slate-800 border-slate-700">
          <DialogHeader>
            <DialogTitle className="text-white">تعديل الفئة</DialogTitle>
            <DialogDescription className="text-slate-400">تعديل بيانات الفئة المحددة</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-name" className="text-white">اسم الفئة (عربي)</Label>
              <Input
                id="edit-name"
                value={newCategory.name}
                onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                className="bg-slate-700 border-slate-600 text-white"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-nameEn" className="text-white">اسم الفئة (إنجليزي)</Label>
              <Input
                id="edit-nameEn"
                value={newCategory.nameEn}
                onChange={(e) => setNewCategory({ ...newCategory, nameEn: e.target.value })}
                className="bg-slate-700 border-slate-600 text-white"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-description" className="text-white">الوصف</Label>
              <Textarea
                id="edit-description"
                value={newCategory.description}
                onChange={(e) => setNewCategory({ ...newCategory, description: e.target.value })}
                className="bg-slate-700 border-slate-600 text-white"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-icon" className="text-white">الأيقونة</Label>
              <Select
                value={newCategory.icon}
                onValueChange={(value) => setNewCategory({ ...newCategory, icon: value })}
              >
                <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  {iconOptions.map((option) => {
                    const Icon = option.icon
                    return (
                      <SelectItem key={option.value} value={option.value}>
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4" />
                          {option.label}
                        </div>
                      </SelectItem>
                    )
                  })}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-color" className="text-white">اللون</Label>
              <Select
                value={newCategory.color}
                onValueChange={(value) => setNewCategory({ ...newCategory, color: value })}
              >
                <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  {colorOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      <div className="flex items-center gap-2">
                        <div className={`w-4 h-4 rounded-full ${option.class}`} />
                        {option.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingCategory(null)} className="border-slate-600 text-slate-300">
              إلغاء
            </Button>
            <Button onClick={handleUpdateCategory} className="bg-blue-600 hover:bg-blue-700">حفظ التغييرات</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
