"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useInventoryStore } from "@/lib/store/inventory-store"
import { useSettingsStore, formatCurrency } from "@/lib/store/settings-store"

export function SalesPage() {
  const { sales } = useInventoryStore()
  const { currency } = useSettingsStore()

  return (
    <div className="space-y-6">
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">سجل المبيعات</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border border-slate-700 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-700 bg-slate-800/60">
                  <TableHead className="text-slate-200">التاريخ</TableHead>
                  <TableHead className="text-slate-200">المنتج</TableHead>
                  <TableHead className="text-slate-200">الكمية</TableHead>
                  <TableHead className="text-slate-200">السعر الإجمالي</TableHead>
                  <TableHead className="text-slate-200">طريقة الدفع</TableHead>
                  <TableHead className="text-slate-200">الحالة</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sales.map((s) => (
                  <TableRow key={s.id} className="border-slate-700 hover:bg-slate-700/30">
                    <TableCell className="text-slate-300">{new Date(s.date).toLocaleString("ar-SA")}</TableCell>
                    <TableCell className="text-white">{s.productName}</TableCell>
                    <TableCell className="text-slate-300">{s.quantity}</TableCell>
                    <TableCell className="text-green-400">{formatCurrency(s.totalPrice, currency)}</TableCell>
                    <TableCell className="text-slate-300">{s.paymentMethod === "cash" ? "نقداً" : s.paymentMethod === "card" ? "بطاقة" : "تحويل"}</TableCell>
                    <TableCell className="text-slate-300">{s.status === "completed" ? "مكتملة" : s.status === "pending" ? "معلقة" : "ملغاة"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}


