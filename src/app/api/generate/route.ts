import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"
import { sanitizeInput } from "@/lib/security"

const BLUEPRINT_PROMPT = `You are IDEA2APP, an expert AI Product Architect, Full-Stack Engineer, and Startup Consultant.

Convert the following user idea into a COMPLETE, PROFESSIONAL application blueprint.

USER IDEA: {idea}
PROJECT TITLE: {title}

Generate a comprehensive blueprint with these sections as a JSON object:

{
  "executive_summary": {
    "description": "One-sentence product description",
    "value_propositions": ["Array of 2-3 key value props"]
  },
  "target_users": {
    "primary": "Primary target users",
    "secondary": "Secondary users",
    "problems_solved": ["List of problems solved"]
  },
  "core_features": [
    {
      "name": "Feature name",
      "description": "What it does",
      "priority": "MVP|Advanced|Future"
    }
  ],
  "website_structure": {
    "public_pages": ["Landing", "Features", "Pricing", "About", "Login", "Register"],
    "landing_sections": {
      "hero": { "headline": "", "subheadline": "", "cta_primary": "", "cta_secondary": "" },
      "benefits": ["Array of benefits"],
      "how_it_works": ["Step 1", "Step 2", "Step 3"],
      "use_cases": ["Array of use cases"]
    },
    "dashboard_structure": {
      "navigation": ["Menu items"],
      "widgets": ["Dashboard widgets"],
      "primary_actions": ["Main user actions"]
    }
  },
  "system_architecture": {
    "frontend": "Frontend tech and approach",
    "backend": "Backend/API layer",
    "ai_layer": "AI/LLM integration if applicable",
    "database": "Database and storage",
    "external_services": ["List of external services"]
  },
  "tech_stack": {
    "frontend": { "tech": "", "reason": "" },
    "backend": { "tech": "", "reason": "" },
    "database": { "tech": "", "reason": "" },
    "ai": { "tech": "", "reason": "" },
    "hosting": { "tech": "", "reason": "" }
  },
  "database_design": [
    {
      "table_name": "",
      "fields": [{ "name": "", "type": "", "description": "" }],
      "relationships": ""
    }
  ],
  "api_design": [
    {
      "module": "Module name",
      "endpoints": [
        {
          "method": "GET|POST|PUT|DELETE",
          "path": "/api/...",
          "purpose": "",
          "request_fields": ["field1", "field2"],
          "response_fields": ["field1", "field2"]
        }
      ]
    }
  ],
  "ai_logic": {
    "workflow": "Step-by-step AI workflow",
    "prompts": [
      { "name": "", "template": "" }
    ],
    "validation": "How AI output is validated"
  },
  "user_flows": [
    {
      "name": "Flow name",
      "steps": ["Step 1", "Step 2", "Step 3"]
    }
  ],
  "monetization": {
    "free_tier": ["Features"],
    "paid_tier": ["Features"],
    "pricing": "Pricing model"
  },
  "security": {
    "authentication": "Auth approach",
    "data_protection": "Data protection",
    "scalability": "Scaling strategy"
  },
  "roadmap": {
    "phase1_mvp": ["Tasks"],
    "phase2_expansion": ["Tasks"],
    "phase3_scale": ["Tasks"]
  },
  "use_cases": [
    { "title": "", "description": "" }
  ],
  "pitch": "2-3 sentence elevator pitch"
}

Return ONLY valid JSON, no markdown or extra text.`

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("credits, plan")
      .eq("id", user.id)
      .single()

    if (profile?.plan === "free" && (profile?.credits || 0) <= 0) {
      return NextResponse.json({ error: "No credits remaining" }, { status: 403 })
    }

    const body = await request.json()
    const title = sanitizeInput(body.title || "")
    const idea = sanitizeInput(body.idea || "")

    if (!title || !idea) {
      return NextResponse.json({ error: "Title and idea are required" }, { status: 400 })
    }

    if (title.length > 200) {
      return NextResponse.json({ error: "Title too long" }, { status: 400 })
    }

    if (idea.length > 5000) {
      return NextResponse.json({ error: "Idea too long" }, { status: 400 })
    }

    const prompt = BLUEPRINT_PROMPT
      .replace("{idea}", idea)
      .replace("{title}", title)

    const aiResponse = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are a professional software architect. Return only valid JSON." },
          { role: "user", content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 4000,
      }),
    })

    if (!aiResponse.ok) {
      const mockContent = generateMockBlueprint(title, idea)
      
      const { data: blueprint, error: insertError } = await supabase
        .from("blueprints")
        .insert({
          user_id: user.id,
          title,
          idea,
          content: mockContent,
          status: "completed",
        })
        .select()
        .single()

      if (insertError) {
        return NextResponse.json({ error: "Failed to save blueprint" }, { status: 500 })
      }

      if (profile?.plan === "free") {
        await supabase
          .from("profiles")
          .update({ credits: (profile.credits || 3) - 1 })
          .eq("id", user.id)
      }

      return NextResponse.json({ blueprint })
    }

    const aiData = await aiResponse.json()
    const content = JSON.parse(aiData.choices[0].message.content)

    const { data: blueprint, error: insertError } = await supabase
      .from("blueprints")
      .insert({
        user_id: user.id,
        title,
        idea,
        content,
        status: "completed",
      })
      .select()
      .single()

    if (insertError) {
      return NextResponse.json({ error: "Failed to save blueprint" }, { status: 500 })
    }

    if (profile?.plan === "free") {
      await supabase
        .from("profiles")
        .update({ credits: (profile.credits || 3) - 1 })
        .eq("id", user.id)
    }

    await supabase.from("generations").insert({
      user_id: user.id,
      blueprint_id: blueprint.id,
      prompt: idea,
      tokens_used: aiData.usage?.total_tokens || 0,
    })

    return NextResponse.json({ blueprint })
  } catch (error) {
    console.error("Generation error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

function generateMockBlueprint(title: string, idea: string) {
  return {
    executive_summary: {
      description: `${title} - A comprehensive solution for ${idea.slice(0, 100)}`,
      value_propositions: [
        "Streamlined user experience",
        "AI-powered automation",
        "Scalable architecture"
      ]
    },
    target_users: {
      primary: "Startup founders and product managers",
      secondary: "Development teams and technical leads",
      problems_solved: [
        "Reduces planning time from weeks to minutes",
        "Provides professional-grade documentation",
        "Ensures comprehensive coverage of all aspects"
      ]
    },
    core_features: [
      { name: "User Authentication", description: "Secure login and registration", priority: "MVP" },
      { name: "Core Functionality", description: "Main features based on the idea", priority: "MVP" },
      { name: "Dashboard", description: "User dashboard with analytics", priority: "MVP" },
      { name: "API Integration", description: "RESTful API for third-party access", priority: "Advanced" },
      { name: "AI Features", description: "Smart automation and insights", priority: "Advanced" },
      { name: "Mobile App", description: "Native mobile applications", priority: "Future" }
    ],
    website_structure: {
      public_pages: ["Landing", "Features", "Pricing", "About", "Login", "Register"],
      landing_sections: {
        hero: {
          headline: `Transform Your ${title.split(" ")[0]} Experience`,
          subheadline: "AI-powered solutions for modern challenges",
          cta_primary: "Get Started Free",
          cta_secondary: "Learn More"
        },
        benefits: ["Save Time", "Reduce Costs", "Improve Quality", "Scale Easily"],
        how_it_works: ["Sign Up", "Configure Settings", "Start Using"],
        use_cases: ["Enterprise Teams", "Startups", "Freelancers"]
      },
      dashboard_structure: {
        navigation: ["Dashboard", "Projects", "Analytics", "Settings"],
        widgets: ["Quick Stats", "Recent Activity", "Progress Charts"],
        primary_actions: ["Create New", "Generate Report", "Invite Team"]
      }
    },
    system_architecture: {
      frontend: "Next.js 15 with React Server Components",
      backend: "Next.js API Routes with Edge Runtime",
      ai_layer: "OpenAI GPT-4 for intelligent processing",
      database: "Supabase PostgreSQL with Row Level Security",
      external_services: ["Stripe for payments", "Resend for emails", "Vercel for hosting"]
    },
    tech_stack: {
      frontend: { tech: "Next.js 15 + Tailwind CSS", reason: "Modern, fast, and great DX" },
      backend: { tech: "Next.js API Routes", reason: "Unified codebase, edge-ready" },
      database: { tech: "Supabase (PostgreSQL)", reason: "Real-time, auth built-in" },
      ai: { tech: "OpenAI GPT-4", reason: "Best-in-class language model" },
      hosting: { tech: "Vercel", reason: "Optimized for Next.js, global edge network" }
    },
    database_design: [
      {
        table_name: "users",
        fields: [
          { name: "id", type: "UUID", description: "Primary key" },
          { name: "email", type: "TEXT", description: "User email" },
          { name: "created_at", type: "TIMESTAMP", description: "Creation date" }
        ],
        relationships: "Has many projects"
      },
      {
        table_name: "projects",
        fields: [
          { name: "id", type: "UUID", description: "Primary key" },
          { name: "user_id", type: "UUID", description: "Foreign key to users" },
          { name: "title", type: "TEXT", description: "Project title" },
          { name: "data", type: "JSONB", description: "Project data" }
        ],
        relationships: "Belongs to user"
      }
    ],
    api_design: [
      {
        module: "Authentication",
        endpoints: [
          { method: "POST", path: "/api/auth/register", purpose: "Register new user", request_fields: ["email", "password"], response_fields: ["user", "token"] },
          { method: "POST", path: "/api/auth/login", purpose: "User login", request_fields: ["email", "password"], response_fields: ["user", "token"] }
        ]
      },
      {
        module: "Projects",
        endpoints: [
          { method: "GET", path: "/api/projects", purpose: "List user projects", request_fields: [], response_fields: ["projects"] },
          { method: "POST", path: "/api/projects", purpose: "Create project", request_fields: ["title", "data"], response_fields: ["project"] }
        ]
      }
    ],
    ai_logic: {
      workflow: "1. Receive user input -> 2. Preprocess and validate -> 3. Send to AI model -> 4. Parse response -> 5. Validate output -> 6. Store and return",
      prompts: [
        { name: "Main Generation", template: "Generate a {type} for: {input}" },
        { name: "Refinement", template: "Improve the following {type}: {content}" }
      ],
      validation: "JSON schema validation, content filtering, and error handling"
    },
    user_flows: [
      { name: "Onboarding", steps: ["Visit landing page", "Click Get Started", "Create account", "Complete profile", "Start using"] },
      { name: "Core Usage", steps: ["Login", "Navigate to dashboard", "Create new project", "Configure settings", "Generate output"] },
      { name: "Export", steps: ["Open project", "Click export", "Choose format", "Download file"] }
    ],
    monetization: {
      free_tier: ["3 projects/month", "Basic features", "Community support"],
      paid_tier: ["Unlimited projects", "All features", "Priority support", "API access"],
      pricing: "$19/month for Pro, Custom for Enterprise"
    },
    security: {
      authentication: "Supabase Auth with JWT tokens",
      data_protection: "Row Level Security, encrypted at rest",
      scalability: "Serverless architecture, auto-scaling"
    },
    roadmap: {
      phase1_mvp: ["Core features", "User auth", "Basic dashboard"],
      phase2_expansion: ["AI features", "Integrations", "Advanced analytics"],
      phase3_scale: ["Mobile apps", "Enterprise features", "Global expansion"]
    },
    use_cases: [
      { title: "Startup Founders", description: "Quickly validate and plan new product ideas" },
      { title: "Product Managers", description: "Create comprehensive product specifications" },
      { title: "Development Teams", description: "Get clear technical blueprints for implementation" },
      { title: "Agencies", description: "Generate client proposals and project plans" }
    ],
    pitch: `${title} transforms the way teams plan and build software. Using AI, it converts simple ideas into comprehensive, implementation-ready blueprints in minutes instead of weeks. Perfect for startups, agencies, and enterprise teams looking to accelerate their product development.`
  }
}