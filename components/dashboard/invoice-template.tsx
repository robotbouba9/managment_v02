"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Printer, Download } from "lucide-react"
import { useSettingsStore, formatCurrency } from "@/lib/store/settings-store"

interface InvoiceItem {
  id: string
  name: string
  quantity: number
  price: number
  total: number
}

interface InvoiceProps {
  invoiceNumber: string
  date: string
  customerName: string
  customerPhone: string
  items: InvoiceItem[]
  subtotal: number
  discount: number
  tax: number
  total: number
  onPrint: () => void
  onDownload: () => void
}

export function InvoiceTemplate({
  invoiceNumber,
  date,
  customerName,
  customerPhone,
  items,
  subtotal,
  discount,
  tax,
  total,
  onPrint,
  onDownload,
}: InvoiceProps) {
  const { currency } = useSettingsStore()
  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader className="text-center border-b">
        <CardTitle className="text-2xl font-bold text-blue-600">فاتورة مبيعات</CardTitle>
        <div className="flex justify-between items-center mt-4">
          <div>
            <p className="text-sm text-gray-600">رقم الفاتورة: {invoiceNumber}</p>
            <p className="text-sm text-gray-600">التاريخ: {date}</p>
          </div>
          <div className="flex gap-2 no-print">
            <Button onClick={onPrint} variant="outline" size="sm">
              <Printer className="w-4 h-4 ml-2" />
              طباعة
            </Button>
            <Button onClick={onDownload} variant="outline" size="sm">
              <Download className="w-4 h-4 ml-2" />
              تحميل PDF
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6">
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div>
            <h3 className="font-semibold mb-2">معلومات العميل:</h3>
            <p>الاسم: {customerName}</p>
            <p>الهاتف: {customerPhone}</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">معلومات الشركة:</h3>
            <p>اسم الشركة</p>
            <p>العنوان</p>
            <p>الهاتف: +966 XX XXX XXXX</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-50">
                <th className="border border-gray-300 p-3 text-right">المنتج</th>
                <th className="border border-gray-300 p-3 text-center">الكمية</th>
                <th className="border border-gray-300 p-3 text-center">السعر</th>
                <th className="border border-gray-300 p-3 text-center">الإجمالي</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td className="border border-gray-300 p-3">{item.name}</td>
                  <td className="border border-gray-300 p-3 text-center">{item.quantity}</td>
                  <td className="border border-gray-300 p-3 text-center">{formatCurrency(item.price, currency)}</td>
                  <td className="border border-gray-300 p-3 text-center">{formatCurrency(item.total, currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex justify-end">
          <div className="w-64">
            <div className="flex justify-between py-2">
              <span>المجموع الفرعي:</span>
              <span>{formatCurrency(subtotal, currency)}</span>
            </div>
            <div className="flex justify-between py-2">
              <span>الخصم:</span>
              <span>-{formatCurrency(discount, currency)}</span>
            </div>
            <div className="flex justify-between py-2">
              <span>الضريبة (15%):</span>
              <span>{formatCurrency(tax, currency)}</span>
            </div>
            <div className="flex justify-between py-2 border-t-2 border-gray-300 font-bold text-lg">
              <span>الإجمالي النهائي:</span>
              <span>{formatCurrency(total, currency)}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center text-sm text-gray-600">
          <p>شكراً لتعاملكم معنا</p>
          <p>للاستفسارات: info@company.com</p>
        </div>
      </CardContent>
    </Card>
  )
}
