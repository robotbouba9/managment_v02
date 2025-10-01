"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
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
import { Checkbox } from "@/components/ui/checkbox"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { ar } from "date-fns/locale"
import {
  FileText,
  Download,
  Printer,
  FileSpreadsheet,
  CalendarIcon,
  Eye,
  Settings,
  BarChart3,
  Users,
  Package,
  ShoppingCart,
} from "lucide-react"

interface ReportTemplate {
  id: string
  name: string
  description: string
  type: "sales" | "inventory" | "customers" | "financial"
  icon: any
  fields: string[]
  formats: ("pdf" | "excel" | "csv")[]
}

export function ReportsExport() {
  const [selectedTemplate, setSelectedTemplate] = useState<string>("")
  const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined,
  })
  const [selectedFields, setSelectedFields] = useState<string[]>([])
  const [selectedFormat, setSelectedFormat] = useState<"pdf" | "excel" | "csv">("pdf")
  const [isExportDialogOpen, setIsExportDialogOpen] = useState(false)
  const [isPreviewDialogOpen, setIsPreviewDialogOpen] = useState(false)
  const [exportHistory, setExportHistory] = useState([
    {
      id: "1",
      name: "تقرير المبيعات الشهري",
      type: "sales",
      format: "pdf",
      date: "2024-01-15",
      size: "2.3 MB",
      status: "completed",
    },
    {
      id: "2",
      name: "قائمة العملاء",
      type: "customers",
      format: "excel",
      date: "2024-01-14",
      size: "1.8 MB",
      status: "completed",
    },
    {
      id: "3",
      name: "تقرير المخزون",
      type: "inventory",
      format: "csv",
      date: "2024-01-13",
      size: "0.9 MB",
      status: "completed",
    },
  ])

  const reportTemplates: ReportTemplate[] = [
    {
      id: "sales-summary",
      name: "ملخص المبيعات",
      description: "تقرير شامل للمبيعات والإيرادات",
      type: "sales",
      icon: BarChart3,
      fields: ["التاريخ", "رقم الطلب", "العميل", "المنتجات", "المبلغ", "الحالة"],
      formats: ["pdf", "excel", "csv"],
    },
    {
      id: "inventory-report",
      name: "تقرير المخزون",
      description: "حالة المخزون الحالية والتنبيهات",
      type: "inventory",
      icon: Package,
      fields: ["اسم المنتج", "رمز المنتج", "الكمية", "الحد الأدنى", "السعر", "المورد"],
      formats: ["pdf", "excel", "csv"],
    },
    {
      id: "customer-list",
      name: "قائمة العملاء",
      description: "بيانات العملاء ومعلومات الاتصال",
      type: "customers",
      icon: Users,
      fields: ["الاسم", "البريد الإلكتروني", "الهاتف", "المدينة", "إجمالي المشتريات", "نقاط الولاء"],
      formats: ["pdf", "excel", "csv"],
    },
    {
      id: "financial-report",
      name: "التقرير المالي",
      description: "الأرباح والخسائر والتحليل المالي",
      type: "financial",
      icon: ShoppingCart,
      fields: ["الشهر", "الإيرادات", "التكاليف", "الأرباح", "هامش الربح", "النمو"],
      formats: ["pdf", "excel"],
    },
  ]

  const mockSalesData = [
    {
      date: "2024-01-15",
      orderId: "ORD-001",
      customer: "أحمد محمد",
      products: "لابتوب Dell XPS 13",
      amount: 4500,
      status: "مكتمل",
    },
    {
      date: "2024-01-14",
      orderId: "ORD-002",
      customer: "فاطمة علي",
      products: "ماوس لاسلكي + كيبورد",
      amount: 430,
      status: "مكتمل",
    },
    {
      date: "2024-01-13",
      orderId: "ORD-003",
      customer: "محمد السعد",
      products: "شاشة Samsung 27 بوصة",
      amount: 1200,
      status: "معلق",
    },
  ]

  const handleTemplateSelect = (templateId: string) => {
    const template = reportTemplates.find((t) => t.id === templateId)
    if (template) {
      setSelectedTemplate(templateId)
      setSelectedFields(template.fields)
      setSelectedFormat(template.formats[0])
    }
  }

  const handleFieldToggle = (field: string) => {
    setSelectedFields((prev) => (prev.includes(field) ? prev.filter((f) => f !== field) : [...prev, field]))
  }

  const handleExport = () => {
    const template = reportTemplates.find((t) => t.id === selectedTemplate)
    if (!template) return

    // Simulate export process
    const newExport = {
      id: Date.now().toString(),
      name: template.name,
      type: template.type,
      format: selectedFormat,
      date: new Date().toISOString().split("T")[0],
      size: "1.5 MB",
      status: "completed" as const,
    }

    setExportHistory([newExport, ...exportHistory])
    setIsExportDialogOpen(false)

    // Simulate file download
    const element = document.createElement("a")
    const file = new Blob([generateMockData()], { type: "text/plain" })
    element.href = URL.createObjectURL(file)
    element.download = `${template.name}.${selectedFormat}`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const generateMockData = () => {
    const template = reportTemplates.find((t) => t.id === selectedTemplate)
    if (!template) return ""

    if (selectedFormat === "csv") {
      return selectedFields.join(",") + "\n" + mockSalesData.map((row) => Object.values(row).join(",")).join("\n")
    }

    return JSON.stringify(mockSalesData, null, 2)
  }

  const handlePrint = () => {
    window.print()
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-600 hover:bg-green-700">مكتمل</Badge>
      case "processing":
        return <Badge className="bg-yellow-600 hover:bg-yellow-700">جاري المعالجة</Badge>
      case "failed":
        return <Badge className="bg-red-600 hover:bg-red-700">فشل</Badge>
      default:
        return <Badge variant="secondary">غير محدد</Badge>
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "sales":
        return <BarChart3 className="h-4 w-4" />
      case "inventory":
        return <Package className="h-4 w-4" />
      case "customers":
        return <Users className="h-4 w-4" />
      case "financial":
        return <ShoppingCart className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">التقارير والتصدير</h1>
          <p className="text-slate-400">إنشاء وتصدير التقارير بصيغ مختلفة مع إمكانية الطباعة</p>
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={handlePrint}
            className="border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent"
          >
            <Printer className="h-4 w-4 mr-2" />
            طباعة
          </Button>

          <Dialog open={isExportDialogOpen} onOpenChange={setIsExportDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Download className="h-4 w-4 mr-2" />
                إنشاء تقرير جديد
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-slate-800 border-slate-700 max-w-4xl">
              <DialogHeader>
                <DialogTitle className="text-white">إنشاء تقرير جديد</DialogTitle>
                <DialogDescription className="text-slate-400">
                  اختر نوع التقرير والحقول المطلوبة وصيغة التصدير
                </DialogDescription>
              </DialogHeader>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Template Selection */}
                <div className="space-y-4">
                  <div>
                    <Label className="text-slate-200 text-base font-medium">اختر نوع التقرير</Label>
                    <div className="grid grid-cols-1 gap-3 mt-3">
                      {reportTemplates.map((template) => {
                        const Icon = template.icon
                        return (
                          <Card
                            key={template.id}
                            className={`cursor-pointer transition-colors ${
                              selectedTemplate === template.id
                                ? "bg-blue-600 border-blue-500"
                                : "bg-slate-700 border-slate-600 hover:bg-slate-600"
                            }`}
                            onClick={() => handleTemplateSelect(template.id)}
                          >
                            <CardContent className="p-4">
                              <div className="flex items-center gap-3">
                                <Icon className="h-5 w-5 text-white" />
                                <div>
                                  <h4 className="font-medium text-white">{template.name}</h4>
                                  <p className="text-sm text-slate-300">{template.description}</p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        )
                      })}
                    </div>
                  </div>

                  {/* Date Range */}
                  <div className="space-y-3">
                    <Label className="text-slate-200 text-base font-medium">نطاق التاريخ</Label>
                    <div className="grid grid-cols-2 gap-3">
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {dateRange.from ? format(dateRange.from, "PPP", { locale: ar }) : "من تاريخ"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0 bg-slate-800 border-slate-700">
                          <Calendar
                            mode="single"
                            selected={dateRange.from}
                            onSelect={(date) => setDateRange({ ...dateRange, from: date })}
                            initialFocus
                            className="bg-slate-800 text-white"
                          />
                        </PopoverContent>
                      </Popover>

                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {dateRange.to ? format(dateRange.to, "PPP", { locale: ar }) : "إلى تاريخ"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0 bg-slate-800 border-slate-700">
                          <Calendar
                            mode="single"
                            selected={dateRange.to}
                            onSelect={(date) => setDateRange({ ...dateRange, to: date })}
                            initialFocus
                            className="bg-slate-800 text-white"
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                </div>

                {/* Configuration */}
                <div className="space-y-4">
                  {/* Fields Selection */}
                  {selectedTemplate && (
                    <div className="space-y-3">
                      <Label className="text-slate-200 text-base font-medium">الحقول المطلوبة</Label>
                      <div className="space-y-2 max-h-48 overflow-y-auto">
                        {reportTemplates
                          .find((t) => t.id === selectedTemplate)
                          ?.fields.map((field) => (
                            <div key={field} className="flex items-center space-x-2 space-x-reverse">
                              <Checkbox
                                id={field}
                                checked={selectedFields.includes(field)}
                                onCheckedChange={() => handleFieldToggle(field)}
                                className="border-slate-600 data-[state=checked]:bg-blue-600"
                              />
                              <Label htmlFor={field} className="text-slate-300 cursor-pointer">
                                {field}
                              </Label>
                            </div>
                          ))}
                      </div>
                    </div>
                  )}

                  {/* Format Selection */}
                  {selectedTemplate && (
                    <div className="space-y-3">
                      <Label className="text-slate-200 text-base font-medium">صيغة التصدير</Label>
                      <Select value={selectedFormat} onValueChange={(value: any) => setSelectedFormat(value)}>
                        <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-700 border-slate-600">
                          {reportTemplates
                            .find((t) => t.id === selectedTemplate)
                            ?.formats.map((format) => (
                              <SelectItem key={format} value={format} className="text-white hover:bg-slate-600">
                                <div className="flex items-center gap-2">
                                  {format === "pdf" && <FileText className="h-4 w-4" />}
                                  {format === "excel" && <FileSpreadsheet className="h-4 w-4" />}
                                  {format === "csv" && <FileText className="h-4 w-4" />}
                                  {format.toUpperCase()}
                                </div>
                              </SelectItem>
                            ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {/* Preview */}
                  {selectedTemplate && (
                    <div className="space-y-3">
                      <Label className="text-slate-200 text-base font-medium">معاينة البيانات</Label>
                      <div className="bg-slate-700 rounded-lg p-4 max-h-48 overflow-y-auto">
                        <Table>
                          <TableHeader>
                            <TableRow className="border-slate-600">
                              {selectedFields.slice(0, 3).map((field) => (
                                <TableHead key={field} className="text-slate-200 text-xs">
                                  {field}
                                </TableHead>
                              ))}
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {mockSalesData.slice(0, 3).map((row, index) => (
                              <TableRow key={index} className="border-slate-600">
                                <TableCell className="text-slate-300 text-xs">{row.date}</TableCell>
                                <TableCell className="text-slate-300 text-xs">{row.orderId}</TableCell>
                                <TableCell className="text-slate-300 text-xs">{row.customer}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setIsExportDialogOpen(false)}
                  className="border-slate-600 text-slate-300"
                >
                  إلغاء
                </Button>
                <Button
                  onClick={() => setIsPreviewDialogOpen(true)}
                  variant="outline"
                  className="border-slate-600 text-slate-300"
                  disabled={!selectedTemplate}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  معاينة
                </Button>
                <Button onClick={handleExport} className="bg-blue-600 hover:bg-blue-700" disabled={!selectedTemplate}>
                  <Download className="h-4 w-4 mr-2" />
                  تصدير التقرير
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Quick Export Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {reportTemplates.map((template) => {
          const Icon = template.icon
          return (
            <Card key={template.id} className="bg-slate-800 border-slate-700 hover:bg-slate-700 transition-colors">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Icon className="h-5 w-5 text-blue-400" />
                  <Badge variant="secondary" className="text-xs">
                    {template.type}
                  </Badge>
                </div>
                <CardTitle className="text-lg text-white">{template.name}</CardTitle>
                <CardDescription className="text-slate-400 text-sm">{template.description}</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-600 bg-transparent"
                    onClick={() => {
                      handleTemplateSelect(template.id)
                      setIsExportDialogOpen(true)
                    }}
                  >
                    <Settings className="h-3 w-3 mr-1" />
                    تخصيص
                  </Button>
                  <Button
                    size="sm"
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                    onClick={() => {
                      handleTemplateSelect(template.id)
                      handleExport()
                    }}
                  >
                    <Download className="h-3 w-3 mr-1" />
                    تصدير
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Export History */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-xl text-white">سجل التصدير</CardTitle>
          <CardDescription className="text-slate-400">التقارير المصدرة مؤخراً</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border border-slate-700 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-700 hover:bg-slate-700/50">
                  <TableHead className="text-slate-200">اسم التقرير</TableHead>
                  <TableHead className="text-slate-200">النوع</TableHead>
                  <TableHead className="text-slate-200">الصيغة</TableHead>
                  <TableHead className="text-slate-200">التاريخ</TableHead>
                  <TableHead className="text-slate-200">الحجم</TableHead>
                  <TableHead className="text-slate-200">الحالة</TableHead>
                  <TableHead className="text-slate-200">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {exportHistory.map((item) => (
                  <TableRow key={item.id} className="border-slate-700 hover:bg-slate-700/30">
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getTypeIcon(item.type)}
                        <span className="font-medium text-white">{item.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{item.type}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-slate-300">
                        {item.format === "pdf" && <FileText className="h-3 w-3" />}
                        {item.format === "excel" && <FileSpreadsheet className="h-3 w-3" />}
                        {item.format === "csv" && <FileText className="h-3 w-3" />}
                        {item.format.toUpperCase()}
                      </div>
                    </TableCell>
                    <TableCell className="text-slate-300">{item.date}</TableCell>
                    <TableCell className="text-slate-300">{item.size}</TableCell>
                    <TableCell>{getStatusBadge(item.status)}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-slate-400 hover:text-white hover:bg-slate-700"
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-slate-400 hover:text-white hover:bg-slate-700"
                        >
                          <Eye className="h-4 w-4" />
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

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .print-area,
          .print-area * {
            visibility: visible;
          }
          .print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>
    </div>
  )
}
