"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

// Format currency function
export const formatCurrency = (amount: number, currency: SupportedCurrency): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount)
}

// Supported currencies
export type SupportedCurrency = "SAR" | "USD" | "EUR" | "AED" | "DZD"

// Supported languages
export type SupportedLanguage = "ar" | "en"

// Supported themes
export type SupportedTheme = "dark" | "light" | "system"

// Integration status
export type IntegrationStatus = "enabled" | "disabled"

// Business settings interface
export interface BusinessSettings {
  businessName: string
  businessNameEn: string
  ownerName: string
  email: string
  phone: string
  address: string
  taxNumber: string
  commercialRegister: string
  currency: SupportedCurrency
  language: SupportedLanguage
  timezone: string
}

// System settings interface
export interface SystemSettings {
  theme: SupportedTheme
  autoBackup: boolean
  enableNotifications: boolean
  enableSounds: boolean
  lowStockThreshold: number
  taxRate: number
}

// Security settings interface
export interface SecuritySettings {
  twoFactorAuth: boolean
  sessionTimeout: number
  passwordExpiry: number
  loginAttempts: number
  enableAuditLog: boolean
  requireStrongPassword: boolean
}

// Integration settings interface
export interface IntegrationSettings {
  emailService: IntegrationStatus
  smsService: IntegrationStatus
  paymentGateway: IntegrationStatus
  printerService: IntegrationStatus
  cloudBackup: IntegrationStatus
  apiAccess: IntegrationStatus
}

// Settings state interface
export interface SettingsState {
  currency: SupportedCurrency
  setCurrency: (currency: SupportedCurrency) => void
  
  business: BusinessSettings
  updateBusinessSettings: (settings: BusinessSettings) => void
  
  system: SystemSettings
  updateSystemSettings: (settings: SystemSettings) => void
  
  security: SecuritySettings
  updateSecuritySettings: (settings: SecuritySettings) => void
  
  integration: IntegrationSettings
  updateIntegrationSettings: (settings: IntegrationSettings) => void
  
  resetSettings: () => void
  
  formatCurrency: (amount: number) => string
}

// Default business settings
const defaultBusinessSettings: BusinessSettings = {
  businessName: "متجري",
  businessNameEn: "My Store",
  ownerName: "المالك",
  email: "info@example.com",
  phone: "0500000000",
  address: "الرياض، المملكة العربية السعودية",
  taxNumber: "123456789",
  commercialRegister: "987654321",
  currency: "SAR",
  language: "ar",
  timezone: "Asia/Riyadh"
}

// Default system settings
const defaultSystemSettings: SystemSettings = {
  theme: "dark",
  autoBackup: true,
  enableNotifications: true,
  enableSounds: true,
  lowStockThreshold: 10,
  taxRate: 15
}

// Default security settings
const defaultSecuritySettings: SecuritySettings = {
  twoFactorAuth: false,
  sessionTimeout: 30,
  passwordExpiry: 90,
  loginAttempts: 5,
  enableAuditLog: true,
  requireStrongPassword: true
}

// Default integration settings
const defaultIntegrationSettings: IntegrationSettings = {
  emailService: "disabled",
  smsService: "disabled",
  paymentGateway: "disabled",
  printerService: "enabled",
  cloudBackup: "disabled",
  apiAccess: "disabled"
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      // Currency state
      currency: "SAR",
      setCurrency: (currency) => set({ currency }),
      
      // Business settings
      business: defaultBusinessSettings,
      updateBusinessSettings: (settings) => set({ business: settings }),
      
      // System settings
      system: defaultSystemSettings,
      updateSystemSettings: (settings) => set({ system: settings }),
      
      // Security settings
      security: defaultSecuritySettings,
      updateSecuritySettings: (settings) => set({ security: settings }),
      
      // Integration settings
      integration: defaultIntegrationSettings,
      updateIntegrationSettings: (settings) => set({ integration: settings }),
      
      // Reset all settings
      resetSettings: () => set({
        currency: "SAR",
        business: defaultBusinessSettings,
        system: defaultSystemSettings,
        security: defaultSecuritySettings,
        integration: defaultIntegrationSettings
      }),
      
      // Format currency
      formatCurrency: (amount) => {
        const { currency } = useSettingsStore.getState()
        return formatCurrency(amount, currency)
      },
    }),
    {
      name: "settings-storage",
      version: 2, // Increment version to reset storage on client
    }
  )
)


