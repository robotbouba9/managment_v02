"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface Product {
  id: string
  name: string
  sku: string
  category: string
  quantity: number
  minStock: number
  price: number
  cost: number
  supplier: string
  lastUpdated: string
  status: "in-stock" | "low-stock" | "out-of-stock"
  barcode?: string
  description?: string
  location?: string
  images?: string[]
}

export interface Category {
  id: string
  name: string
  description: string
  icon: string
  color: string
  productCount: number
}

export interface Sale {
  id: string
  productId: string
  productName: string
  quantity: number
  unitPrice: number
  totalPrice: number
  customerId?: string
  customerName?: string
  date: string
  paymentMethod: "cash" | "card" | "transfer"
  status: "completed" | "pending" | "cancelled"
}

export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  address: string
  totalPurchases: number
  lastPurchase: string
  loyaltyPoints: number
  tier: "bronze" | "silver" | "gold"
}

interface InventoryStore {
  // Products
  products: Product[]
  addProduct: (product: Omit<Product, "id" | "lastUpdated" | "status">) => void
  updateProduct: (id: string, updates: Partial<Product>) => void
  deleteProduct: (id: string) => void
  getProduct: (id: string) => Product | undefined

  // Categories
  categories: Category[]
  addCategory: (category: Omit<Category, "id" | "productCount">) => void
  updateCategory: (id: string, updates: Partial<Category>) => void
  deleteCategory: (id: string) => void

  // Sales
  sales: Sale[]
  addSale: (sale: Omit<Sale, "id" | "date">) => void
  updateSale: (id: string, updates: Partial<Sale>) => void
  deleteSale: (id: string) => void

  // Customers
  customers: Customer[]
  addCustomer: (customer: Omit<Customer, "id" | "totalPurchases" | "lastPurchase" | "loyaltyPoints">) => void
  updateCustomer: (id: string, updates: Partial<Customer>) => void
  deleteCustomer: (id: string) => void

  // Analytics
  getAnalytics: () => {
    totalProducts: number
    totalValue: number
    lowStockCount: number
    outOfStockCount: number
    totalSales: number
    totalRevenue: number
    topProducts: Array<{ product: Product; salesCount: number }>
    recentSales: Sale[]
  }

  // Notifications
  notifications: Array<{
    id: string
    type: "low-stock" | "out-of-stock" | "new-sale" | "system"
    title: string
    message: string
    date: string
    read: boolean
  }>
  addNotification: (notification: Omit<InventoryStore["notifications"][0], "id" | "date" | "read">) => void
  markNotificationRead: (id: string) => void
  clearNotifications: () => void
}

const generateId = () => Date.now().toString() + Math.random().toString(36).substr(2, 9)

const updateProductStatus = (product: Product): Product => ({
  ...product,
  status: product.quantity === 0 ? "out-of-stock" : product.quantity <= product.minStock ? "low-stock" : "in-stock",
})

export const useInventoryStore = create<InventoryStore>()(
  persist(
    (set, get) => ({
      // Initial data
      products: [
        {
          id: "1",
          name: "iPhone 15 Pro",
          sku: "IPH-15P-001",
          category: "الهواتف الذكية",
          quantity: 25,
          minStock: 10,
          price: 4500,
          cost: 3200,
          supplier: "Apple Arabia",
          lastUpdated: "2024-01-15",
          status: "in-stock",
          barcode: "1234567890123",
          description: "أحدث هاتف من آبل مع كاميرا متطورة",
          location: "A1-B2",
        },
        {
          id: "2",
          name: "قميص قطني أزرق",
          sku: "SHT-CTN-002",
          category: "الملابس",
          quantity: 5,
          minStock: 15,
          price: 150,
          cost: 90,
          supplier: "Fashion House",
          lastUpdated: "2024-01-14",
          status: "low-stock",
          barcode: "2345678901234",
          description: "قميص قطني عالي الجودة",
          location: "B2-C3",
        },
      ],

      categories: [
        {
          id: "1",
          name: "الهواتف الذكية",
          description: "أحدث الهواتف الذكية والإكسسوارات",
          icon: "Smartphone",
          color: "blue",
          productCount: 1,
        },
        {
          id: "2",
          name: "الملابس",
          description: "ملابس رجالية ونسائية وأطفال",
          icon: "Shirt",
          color: "green",
          productCount: 1,
        },
      ],

      sales: [],
      customers: [],
      notifications: [],

      // Product methods
      addProduct: (productData) => {
        const product: Product = {
          ...productData,
          id: generateId(),
          lastUpdated: new Date().toISOString().split("T")[0],
          status:
            productData.quantity === 0
              ? "out-of-stock"
              : productData.quantity <= productData.minStock
                ? "low-stock"
                : "in-stock",
        }

        set((state) => ({
          products: [...state.products, product],
          categories: state.categories.map((cat) =>
            cat.name === product.category ? { ...cat, productCount: cat.productCount + 1 } : cat,
          ),
        }))

        // Add notification for new product
        get().addNotification({
          type: "system",
          title: "منتج جديد",
          message: `تم إضافة المنتج: ${product.name}`,
        })
      },

      updateProduct: (id, updates) => {
        set((state) => {
          const updatedProducts = state.products.map((product) => {
            if (product.id === id) {
              const updated = updateProductStatus({
                ...product,
                ...updates,
                lastUpdated: new Date().toISOString().split("T")[0],
              })

              // Check for low stock notification
              if (updated.status === "low-stock" && product.status !== "low-stock") {
                get().addNotification({
                  type: "low-stock",
                  title: "مخزون منخفض",
                  message: `المنتج ${updated.name} يحتاج إعادة تموين`,
                })
              }

              // Check for out of stock notification
              if (updated.status === "out-of-stock" && product.status !== "out-of-stock") {
                get().addNotification({
                  type: "out-of-stock",
                  title: "نفد المخزون",
                  message: `المنتج ${updated.name} نفد من المخزون`,
                })
              }

              return updated
            }
            return product
          })

          return { products: updatedProducts }
        })
      },

      deleteProduct: (id) => {
        set((state) => {
          const product = state.products.find((p) => p.id === id)
          if (!product) return state

          return {
            products: state.products.filter((p) => p.id !== id),
            categories: state.categories.map((cat) =>
              cat.name === product.category ? { ...cat, productCount: Math.max(0, cat.productCount - 1) } : cat,
            ),
          }
        })
      },

      getProduct: (id) => {
        return get().products.find((p) => p.id === id)
      },

      // Category methods
      addCategory: (categoryData) => {
        const category: Category = {
          ...categoryData,
          id: generateId(),
          productCount: 0,
        }

        set((state) => ({
          categories: [...state.categories, category],
        }))
      },

      updateCategory: (id, updates) => {
        set((state) => ({
          categories: state.categories.map((cat) => (cat.id === id ? { ...cat, ...updates } : cat)),
        }))
      },

      deleteCategory: (id) => {
        set((state) => ({
          categories: state.categories.filter((cat) => cat.id !== id),
        }))
      },

      // Sales methods
      addSale: (saleData) => {
        const sale: Sale = {
          ...saleData,
          id: generateId(),
          date: new Date().toISOString(),
        }

        set((state) => ({ sales: [...state.sales, sale] }))

        // Update product quantity
        get().updateProduct(sale.productId, {
          quantity: (get().getProduct(sale.productId)?.quantity || 0) - sale.quantity,
        })

        // Add notification
        get().addNotification({
          type: "new-sale",
          title: "مبيعة جديدة",
          message: `تم بيع ${sale.quantity} من ${sale.productName}`,
        })
      },

      updateSale: (id, updates) => {
        set((state) => ({
          sales: state.sales.map((sale) => (sale.id === id ? { ...sale, ...updates } : sale)),
        }))
      },

      deleteSale: (id) => {
        set((state) => ({
          sales: state.sales.filter((sale) => sale.id !== id),
        }))
      },

      // Customer methods
      addCustomer: (customerData) => {
        const customer: Customer = {
          ...customerData,
          id: generateId(),
          totalPurchases: 0,
          lastPurchase: "",
          loyaltyPoints: 0,
          tier: "bronze",
        }

        set((state) => ({
          customers: [...state.customers, customer],
        }))
      },

      updateCustomer: (id, updates) => {
        set((state) => ({
          customers: state.customers.map((customer) => (customer.id === id ? { ...customer, ...updates } : customer)),
        }))
      },

      deleteCustomer: (id) => {
        set((state) => ({
          customers: state.customers.filter((customer) => customer.id !== id),
        }))
      },

      // Analytics
      getAnalytics: () => {
        const state = get()
        const totalProducts = state.products.length
        const totalValue = state.products.reduce((sum, p) => sum + p.quantity * p.cost, 0)
        const lowStockCount = state.products.filter((p) => p.status === "low-stock").length
        const outOfStockCount = state.products.filter((p) => p.status === "out-of-stock").length
        const totalSales = state.sales.length
        const totalRevenue = state.sales.reduce((sum, s) => sum + s.totalPrice, 0)

        // Top products by sales
        const productSales = state.sales.reduce(
          (acc, sale) => {
            acc[sale.productId] = (acc[sale.productId] || 0) + sale.quantity
            return acc
          },
          {} as Record<string, number>,
        )

        const topProducts = Object.entries(productSales)
          .map(([productId, salesCount]) => ({
            product: state.products.find((p) => p.id === productId)!,
            salesCount,
          }))
          .filter((item) => item.product)
          .sort((a, b) => b.salesCount - a.salesCount)
          .slice(0, 5)

        const recentSales = state.sales
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
          .slice(0, 10)

        return {
          totalProducts,
          totalValue,
          lowStockCount,
          outOfStockCount,
          totalSales,
          totalRevenue,
          topProducts,
          recentSales,
        }
      },

      // Notifications
      addNotification: (notificationData) => {
        const notification = {
          ...notificationData,
          id: generateId(),
          date: new Date().toISOString(),
          read: false,
        }

        set((state) => ({
          notifications: [notification, ...state.notifications].slice(0, 50), // Keep only last 50
        }))
      },

      markNotificationRead: (id) => {
        set((state) => ({
          notifications: state.notifications.map((notif) => (notif.id === id ? { ...notif, read: true } : notif)),
        }))
      },

      clearNotifications: () => {
        set({ notifications: [] })
      },
    }),
    {
      name: "inventory-store",
      version: 1,
    },
  ),
)
