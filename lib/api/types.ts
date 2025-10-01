// API Types for FastAPI Backend Integration
export interface User {
  id: string
  email: string
  name: string
  role: "admin" | "manager" | "employee"
  avatar?: string
  createdAt: string
  lastLogin?: string
}

export interface Category {
  id: string
  name: string
  nameEn: string
  description?: string
  icon: string
  color: string
  parentId?: string
  isActive: boolean
  productsCount: number
  createdAt: string
  updatedAt: string
}

export interface Product {
  id: string
  name: string
  nameEn?: string
  description?: string
  sku: string
  barcode?: string
  categoryId: string
  category?: Category
  price: number
  costPrice: number
  stock: number
  minStock: number
  maxStock?: number
  unit: string
  images: string[]
  isActive: boolean
  tags: string[]
  supplier?: string
  location?: string
  expiryDate?: string
  createdAt: string
  updatedAt: string
}

export interface Customer {
  id: string
  name: string
  email?: string
  phone?: string
  address?: string
  city?: string
  country?: string
  type: "individual" | "company"
  companyName?: string
  taxNumber?: string
  creditLimit?: number
  balance: number
  loyaltyPoints: number
  totalPurchases: number
  lastPurchase?: string
  isActive: boolean
  notes?: string
  createdAt: string
  updatedAt: string
}

export interface Sale {
  id: string
  invoiceNumber: string
  customerId?: string
  customer?: Customer
  items: SaleItem[]
  subtotal: number
  discount: number
  discountType: "percentage" | "fixed"
  tax: number
  taxRate: number
  total: number
  paymentMethod: "cash" | "card" | "transfer" | "credit"
  paymentStatus: "paid" | "pending" | "partial"
  paidAmount: number
  changeAmount: number
  notes?: string
  cashierId: string
  cashier?: User
  createdAt: string
  updatedAt: string
}

export interface SaleItem {
  id: string
  productId: string
  product?: Product
  quantity: number
  unitPrice: number
  discount: number
  total: number
}

export interface Notification {
  id: string
  type: "info" | "warning" | "error" | "success"
  category: "stock" | "sales" | "customers" | "system"
  title: string
  message: string
  isRead: boolean
  userId?: string
  actionUrl?: string
  metadata?: Record<string, any>
  createdAt: string
  readAt?: string
}

export interface Settings {
  id: string
  companyName: string
  companyLogo?: string
  address: string
  phone: string
  email: string
  website?: string
  taxNumber?: string
  currency: string
  language: "ar" | "en"
  timezone: string
  dateFormat: string
  lowStockThreshold: number
  autoBackup: boolean
  backupFrequency: "daily" | "weekly" | "monthly"
  emailNotifications: boolean
  smsNotifications: boolean
  soundNotifications: boolean
  twoFactorAuth: boolean
  sessionTimeout: number
  maxLoginAttempts: number
  theme: "light" | "dark" | "auto"
  updatedAt: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
  errors?: string[]
  pagination?: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export interface PaginationParams {
  page?: number
  limit?: number
  search?: string
  sortBy?: string
  sortOrder?: "asc" | "desc"
  filters?: Record<string, any>
}

// API Endpoints Configuration
export const API_ENDPOINTS = {
  // Authentication
  LOGIN: "/auth/login",
  LOGOUT: "/auth/logout",
  REFRESH: "/auth/refresh",
  PROFILE: "/auth/profile",

  // Categories
  CATEGORIES: "/categories",
  CATEGORY_BY_ID: (id: string) => `/categories/${id}`,

  // Products
  PRODUCTS: "/products",
  PRODUCT_BY_ID: (id: string) => `/products/${id}`,
  PRODUCT_BY_BARCODE: (barcode: string) => `/products/barcode/${barcode}`,
  LOW_STOCK_PRODUCTS: "/products/low-stock",

  // Customers
  CUSTOMERS: "/customers",
  CUSTOMER_BY_ID: (id: string) => `/customers/${id}`,
  CUSTOMER_PURCHASES: (id: string) => `/customers/${id}/purchases`,

  // Sales
  SALES: "/sales",
  SALE_BY_ID: (id: string) => `/sales/${id}`,
  DAILY_SALES: "/sales/daily",
  SALES_REPORT: "/sales/report",

  // Notifications
  NOTIFICATIONS: "/notifications",
  MARK_NOTIFICATION_READ: (id: string) => `/notifications/${id}/read`,
  MARK_ALL_READ: "/notifications/mark-all-read",

  // Settings
  SETTINGS: "/settings",

  // Analytics
  DASHBOARD_STATS: "/analytics/dashboard",
  SALES_ANALYTICS: "/analytics/sales",
  INVENTORY_ANALYTICS: "/analytics/inventory",
  CUSTOMER_ANALYTICS: "/analytics/customers",

  // Reports
  EXPORT_PRODUCTS: "/reports/products/export",
  EXPORT_SALES: "/reports/sales/export",
  EXPORT_CUSTOMERS: "/reports/customers/export",
} as const
