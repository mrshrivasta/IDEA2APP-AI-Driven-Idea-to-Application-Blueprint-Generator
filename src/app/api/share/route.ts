import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"
import { nanoid } from "nanoid"
import { validateUUID } from "@/lib/security"

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const blueprintId = body.blueprintId

    if (!blueprintId || !validateUUID(blueprintId)) {
      return NextResponse.json({ error: "Valid Blueprint ID is required" }, { status: 400 })
    }

    const { data: blueprint, error: blueprintError } = await supabase
      .from("blueprints")
      .select("id, user_id, share_token")
      .eq("id", blueprintId)
      .eq("user_id", user.id)
      .single()

    if (blueprintError || !blueprint) {
      return NextResponse.json({ error: "Blueprint not found" }, { status: 404 })
    }

    if (blueprint.share_token) {
      return NextResponse.json({ shareToken: blueprint.share_token })
    }

    const shareToken = nanoid(12)

    const { error: updateError } = await supabase
      .from("blueprints")
      .update({ share_token: shareToken })
      .eq("id", blueprintId)

    if (updateError) {
      return NextResponse.json({ error: "Failed to generate share link" }, { status: 500 })
    }

    return NextResponse.json({ shareToken })
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const supabase = await createClient()
    
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { blueprintId } = await request.json()

    const { error } = await supabase
      .from("blueprints")
      .update({ share_token: null })
      .eq("id", blueprintId)
      .eq("user_id", user.id)

    if (error) {
      return NextResponse.json({ error: "Failed to revoke share link" }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}