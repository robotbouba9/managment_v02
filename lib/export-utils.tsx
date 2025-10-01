import jsPDF from "jspdf"
import "jspdf-autotable"
import * as XLSX from "xlsx"

// Extend jsPDF type to include autoTable
declare module "jspdf" {
  interface jsPDF {
    autoTable: (options: any) => jsPDF
  }
}

export interface ExportData {
  headers: string[]
  data: any[]
  title: string
  filename: string
}

export const exportToPDF = (exportData: ExportData) => {
  const doc = new jsPDF()

  // Add title
  doc.setFontSize(20)
  doc.text(exportData.title, 20, 20)

  // Add date
  doc.setFontSize(12)
  doc.text(`تاريخ التقرير: ${new Date().toLocaleDateString("ar-SA")}`, 20, 35)

  // Add table
  doc.autoTable({
    head: [exportData.headers],
    body: exportData.data,
    startY: 50,
    styles: {
      font: "helvetica",
      fontSize: 10,
      cellPadding: 5,
    },
    headStyles: {
      fillColor: [59, 130, 246],
      textColor: 255,
      fontStyle: "bold",
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252],
    },
  })

  doc.save(`${exportData.filename}.pdf`)
}

export const exportToExcel = (exportData: ExportData) => {
  const ws = XLSX.utils.aoa_to_sheet([
    [exportData.title],
    [`تاريخ التقرير: ${new Date().toLocaleDateString("ar-SA")}`],
    [],
    exportData.headers,
    ...exportData.data,
  ])

  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, "التقرير")

  XLSX.writeFile(wb, `${exportData.filename}.xlsx`)
}

export const printReport = (elementId: string) => {
  const printContent = document.getElementById(elementId)
  if (!printContent) return

  const printWindow = window.open("", "_blank")
  if (!printWindow) return

  printWindow.document.write(`
    <html>
      <head>
        <title>طباعة التقرير</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th, td { border: 1px solid #ddd; padding: 8px; text-align: right; }
          th { background-color: #f2f2f2; font-weight: bold; }
          .header { text-align: center; margin-bottom: 20px; }
          .date { color: #666; font-size: 14px; }
          @media print {
            body { margin: 0; }
            .no-print { display: none; }
          }
        </style>
      </head>
      <body>
        ${printContent.innerHTML}
      </body>
    </html>
  `)

  printWindow.document.close()
  printWindow.print()
}
