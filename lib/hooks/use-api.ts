"use client"

// Custom hooks for API integration
import { useState, useEffect, useCallback } from "react"
import { apiClient } from "../api/client"
import type { ApiResponse, PaginationParams } from "../api/types"

export function useApi<T>(endpoint: string, params?: PaginationParams, dependencies: any[] = []) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await apiClient.get<T>(endpoint, params)

      if (response.success) {
        setData(response.data || null)
      } else {
        setError(response.message || "حدث خطأ في تحميل البيانات")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "حدث خطأ غير متوقع")
    } finally {
      setLoading(false)
    }
  }, [endpoint, JSON.stringify(params), ...dependencies])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const refetch = useCallback(() => {
    fetchData()
  }, [fetchData])

  return { data, loading, error, refetch }
}

export function useMutation<T, D = any>() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const mutate = useCallback(
    async (method: "POST" | "PUT" | "DELETE", endpoint: string, data?: D): Promise<ApiResponse<T> | null> => {
      try {
        setLoading(true)
        setError(null)

        let response: ApiResponse<T>

        switch (method) {
          case "POST":
            response = await apiClient.post<T>(endpoint, data)
            break
          case "PUT":
            response = await apiClient.put<T>(endpoint, data)
            break
          case "DELETE":
            response = await apiClient.delete<T>(endpoint)
            break
          default:
            throw new Error("طريقة غير مدعومة")
        }

        if (!response.success) {
          setError(response.message || "حدث خطأ في العملية")
        }

        return response
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "حدث خطأ غير متوقع"
        setError(errorMessage)
        return null
      } finally {
        setLoading(false)
      }
    },
    [],
  )

  return { mutate, loading, error }
}

// Specific hooks for common operations
export function useCategories(params?: PaginationParams) {
  return useApi("/categories", params)
}

export function useProducts(params?: PaginationParams) {
  return useApi("/products", params)
}

export function useCustomers(params?: PaginationParams) {
  return useApi("/customers", params)
}

export function useSales(params?: PaginationParams) {
  return useApi("/sales", params)
}

export function useNotifications() {
  return useApi("/notifications")
}

export function useDashboardStats() {
  return useApi("/analytics/dashboard")
}
