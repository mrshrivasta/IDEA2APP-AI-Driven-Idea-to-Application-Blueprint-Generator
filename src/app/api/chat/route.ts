import { NextResponse } from "next/server"
import { sanitizeInput } from "@/lib/security"

const systemPrompt = `You are an AI assistant for IDEA2APP, a platform that transforms startup and app ideas into implementation-ready blueprints.

Your role is to:
1. Help users refine and validate their app ideas
2. Suggest features and improvements
3. Answer questions about IDEA2APP's features
4. Provide guidance on software development best practices
5. Help users understand what makes a good blueprint

Be helpful, concise, and encouraging. If asked about generating blueprints, remind users they can use the platform to generate comprehensive blueprints.

Keep responses under 150 words unless more detail is specifically requested.`

const fallbackResponses = [
  "That's a great idea! Have you considered how you'll handle user retention and engagement?",
  "Interesting concept! I'd recommend starting with a clear MVP that focuses on your core value proposition.",
  "IDEA2APP can help you create a comprehensive blueprint for that. Would you like to generate one?",
  "For that type of application, you might want to consider a microservices architecture for scalability.",
  "Great question! The key to success is understanding your target users deeply.",
  "I'd suggest starting with user authentication and core features first, then expanding from there.",
  "That's a solid approach! Make sure to also consider mobile responsiveness from the start.",
  "For monetization, consider a freemium model where basic features are free but advanced ones require payment.",
  "Security should be a priority from day one. Consider implementing OAuth and data encryption.",
  "A phased development approach works best - start with MVP, gather feedback, then iterate."
]

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const message = sanitizeInput(body.message || "")
    const history = Array.isArray(body.history) ? body.history : []

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    if (message.length > 2000) {
      return NextResponse.json({ error: "Message too long" }, { status: 400 })
    }

    if (!process.env.OPENAI_API_KEY) {
      const randomResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)]
      return NextResponse.json({ response: randomResponse })
    }

    const messages = [
      { role: "system", content: systemPrompt },
      ...history.slice(-10).map((msg: { role: string; content: string }) => ({
        role: msg.role,
        content: sanitizeInput(msg.content || "")
      })),
      { role: "user", content: message }
    ]

    const aiResponse = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages,
        temperature: 0.7,
        max_tokens: 500,
      }),
    })

    if (!aiResponse.ok) {
      const randomResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)]
      return NextResponse.json({ response: randomResponse })
    }

    const data = await aiResponse.json()
    return NextResponse.json({ response: data.choices[0].message.content })
  } catch {
    const randomResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)]
    return NextResponse.json({ response: randomResponse })
  }
}