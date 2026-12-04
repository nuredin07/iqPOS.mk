import {
  ShoppingBag, LayoutGrid, QrCode, CreditCard, BarChart3, Users, Building2, ShieldCheck,
  Monitor, Tablet, Wifi, Printer,
} from 'lucide-react'

const ICONS = { ShoppingBag, LayoutGrid, QrCode, CreditCard, BarChart3, Users, Building2, ShieldCheck, Monitor, Tablet, Wifi, Printer }

export function Icon({ name, ...props }) {
  const C = ICONS[name]
  return C ? <C {...props} /> : null
}
