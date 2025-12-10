"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { 
  FileText, Clock, Trash2, Search, Filter, Download, 
  GitCompare, Loader2, Eye, MoreHorizontal, Calendar
} from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface Blueprint {
  id: string
  title: string
  idea: string
  status: string
  created_at: string
}

export default function HistoryPage() {
  const [blueprints, setBlueprints] = useState<Blueprint[]>([])
  const [filteredBlueprints, setFilteredBlueprints] = useState<Blueprint[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("newest")
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    async function loadBlueprints() {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        router.push("/login")
        return
      }

      const { data } = await supabase
        .from("blueprints")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })

      setBlueprints(data || [])
      setFilteredBlueprints(data || [])
      setLoading(false)
    }

    loadBlueprints()
  }, [supabase, router])

  useEffect(() => {
    let filtered = [...blueprints]
    
    if (searchQuery) {
      filtered = filtered.filter(b => 
        b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.idea.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    if (sortBy === "newest") {
      filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    } else if (sortBy === "oldest") {
      filtered.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
    } else if (sortBy === "alphabetical") {
      filtered.sort((a, b) => a.title.localeCompare(b.title))
    }

    setFilteredBlueprints(filtered)
  }, [searchQuery, sortBy, blueprints])

  async function handleDelete(id: string) {
    const { error } = await supabase.from("blueprints").delete().eq("id", id)
    if (error) {
      toast.error("Failed to delete blueprint")
      return
    }
    setBlueprints(blueprints.filter(b => b.id !== id))
    setSelectedIds(selectedIds.filter(i => i !== id))
    toast.success("Blueprint deleted")
  }

  async function handleBulkDelete() {
    if (selectedIds.length === 0) return
    
    const { error } = await supabase
      .from("blueprints")
      .delete()
      .in("id", selectedIds)
    
    if (error) {
      toast.error("Failed to delete blueprints")
      return
    }
    
    setBlueprints(blueprints.filter(b => !selectedIds.includes(b.id)))
    setSelectedIds([])
    toast.success(`${selectedIds.length} blueprints deleted`)
  }

  function toggleSelect(id: string) {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    )
  }

  function toggleSelectAll() {
    if (selectedIds.length === filteredBlueprints.length) {
      setSelectedIds([])
    } else {
      setSelectedIds(filteredBlueprints.map(b => b.id))
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Blueprint History</h1>
        <p className="mt-1 text-muted-foreground">
          View and manage all your generated blueprints
        </p>
      </div>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search blueprints..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-40">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
              <SelectItem value="alphabetical">A-Z</SelectItem>
            </SelectContent>
          </Select>
        </div>
        {selectedIds.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              {selectedIds.length} selected
            </span>
            {selectedIds.length === 2 && (
              <Link href={`/dashboard/compare?ids=${selectedIds.join(",")}`}>
                <Button variant="outline" size="sm" className="gap-2">
                  <GitCompare className="h-4 w-4" />
                  Compare
                </Button>
              </Link>
            )}
            <Button variant="destructive" size="sm" onClick={handleBulkDelete} className="gap-2">
              <Trash2 className="h-4 w-4" />
              Delete
            </Button>
          </div>
        )}
      </div>

      <Card className="border-border/50">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-4">
            <Checkbox
              checked={selectedIds.length === filteredBlueprints.length && filteredBlueprints.length > 0}
              onCheckedChange={toggleSelectAll}
            />
            <span className="text-sm text-muted-foreground">
              {filteredBlueprints.length} blueprints
            </span>
          </div>
        </CardHeader>
        <CardContent>
          {filteredBlueprints.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <FileText className="h-12 w-12 text-muted-foreground/50" />
              <p className="mt-4 text-lg font-medium">No blueprints found</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {searchQuery ? "Try a different search term" : "Create your first blueprint to get started"}
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {filteredBlueprints.map((blueprint) => (
                <div
                  key={blueprint.id}
                  className={`flex items-center gap-4 rounded-lg border p-4 transition-colors hover:bg-muted/50 ${
                    selectedIds.includes(blueprint.id) ? "border-primary bg-primary/5" : "border-border/50"
                  }`}
                >
                  <Checkbox
                    checked={selectedIds.includes(blueprint.id)}
                    onCheckedChange={() => toggleSelect(blueprint.id)}
                  />
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium truncate">{blueprint.title}</h3>
                    <p className="text-sm text-muted-foreground truncate">{blueprint.idea}</p>
                  </div>
                  <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    {new Date(blueprint.created_at).toLocaleDateString()}
                  </div>
                  <Badge variant="secondary">{blueprint.status}</Badge>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/blueprint/${blueprint.id}`}>
                          <Eye className="h-4 w-4 mr-2" />
                          View
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href={`/blueprint/${blueprint.id}?export=json`}>
                          <Download className="h-4 w-4 mr-2" />
                          Export
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        className="text-destructive"
                        onClick={() => handleDelete(blueprint.id)}
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
