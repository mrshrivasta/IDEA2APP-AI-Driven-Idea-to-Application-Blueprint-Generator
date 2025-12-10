"use client"

import { Button } from "@/components/ui/button"
import { 
  LayoutDashboard, FileText, History, Settings, LogOut, 
  Sparkles, Plus, Shield, GitCompare, BarChart3
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

interface SidebarProps {
  isAdmin?: boolean
}

export function DashboardSidebar({ isAdmin }: SidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  async function handleSignOut() {
    await supabase.auth.signOut()
    router.push("/")
    router.refresh()
  }

  const navItems = [
    { href: "/dashboard", icon: LayoutDashboard, label: "Overview" },
    { href: "/dashboard/history", icon: History, label: "History" },
    { href: "/dashboard/compare", icon: GitCompare, label: "Compare" },
    { href: "/dashboard/settings", icon: Settings, label: "Settings" },
  ]

  if (isAdmin) {
    navItems.push({ href: "/admin", icon: Shield, label: "Admin" })
  }

  return (
    <div className="flex h-full flex-col border-r border-border/50 bg-card">
      <div className="flex h-16 items-center gap-2 border-b border-border/50 px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold tracking-tight">IDEA2APP</span>
        </Link>
      </div>
      
      <div className="p-4">
        <Link href="/dashboard">
          <Button className="w-full gap-2">
            <Plus className="h-4 w-4" />
            New Blueprint
          </Button>
        </Link>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className={`w-full justify-start gap-3 ${isActive ? "bg-secondary" : ""}`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Button>
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-border/50 p-4">
        <Button 
          variant="ghost" 
          className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground"
          onClick={handleSignOut}
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </Button>
      </div>
    </div>
  )
}