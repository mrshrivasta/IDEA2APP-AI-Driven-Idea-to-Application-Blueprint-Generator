import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"
import { validateEmail, sanitizeInput } from "@/lib/security"

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const email = sanitizeInput(body.email || "").toLowerCase()
    
    if (!email || !validateEmail(email)) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 })
    }

    const supabase = await createClient()
    
    const { data: existing } = await supabase
      .from("newsletter_subscribers")
      .select("id")
      .eq("email", email)
      .single()

    if (existing) {
      return NextResponse.json({ message: "Already subscribed" }, { status: 200 })
    }

    const { error } = await supabase
      .from("newsletter_subscribers")
      .insert({ email })

    if (error) throw error

    return NextResponse.json({ message: "Subscribed successfully" }, { status: 200 })
  } catch {
    return NextResponse.json({ error: "Failed to subscribe" }, { status: 500 })
  }
}