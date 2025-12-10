import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"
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

    const { data: blueprint, error } = await supabase
      .from("blueprints")
      .select("*")
      .eq("id", blueprintId)
      .eq("user_id", user.id)
      .single()

    if (error || !blueprint) {
      return NextResponse.json({ error: "Blueprint not found" }, { status: 404 })
    }

    const content = blueprint.content
    const readme = generateReadme(blueprint.title, blueprint.idea, content)

    return NextResponse.json({ readme })
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

function generateReadme(title: string, idea: string, content: Record<string, unknown>) {
  const c = content as {
    executive_summary?: { description?: string; value_propositions?: string[] }
    core_features?: { name: string; description: string; priority: string }[]
    tech_stack?: Record<string, { tech: string; reason: string }>
    database_design?: { table_name: string; fields?: { name: string; type: string }[] }[]
    api_design?: { module: string; endpoints?: { method: string; path: string; purpose: string }[] }[]
    roadmap?: { phase1_mvp?: string[]; phase2_expansion?: string[]; phase3_scale?: string[] }
    security?: { authentication?: string; data_protection?: string }
  }

  return `# ${title}

${c.executive_summary?.description || idea}

## Overview

${c.executive_summary?.value_propositions?.map(v => `- ${v}`).join('\n') || ''}

## Features

### MVP Features
${c.core_features?.filter(f => f.priority === 'MVP').map(f => `- **${f.name}**: ${f.description}`).join('\n') || 'No MVP features defined'}

### Advanced Features
${c.core_features?.filter(f => f.priority === 'Advanced').map(f => `- **${f.name}**: ${f.description}`).join('\n') || 'No advanced features defined'}

### Future Features
${c.core_features?.filter(f => f.priority === 'Future').map(f => `- **${f.name}**: ${f.description}`).join('\n') || 'No future features defined'}

## Tech Stack

| Category | Technology | Reason |
|----------|------------|--------|
${c.tech_stack ? Object.entries(c.tech_stack).map(([key, value]) => `| ${key} | ${value.tech} | ${value.reason} |`).join('\n') : '| - | - | - |'}

## Database Schema

${c.database_design?.map(table => `### ${table.table_name}

| Field | Type |
|-------|------|
${table.fields?.map(f => `| ${f.name} | ${f.type} |`).join('\n') || '| - | - |'}
`).join('\n') || 'No database schema defined'}

## API Endpoints

${c.api_design?.map(module => `### ${module.module}

| Method | Path | Purpose |
|--------|------|---------|
${module.endpoints?.map(e => `| ${e.method} | \`${e.path}\` | ${e.purpose} |`).join('\n') || '| - | - | - |'}
`).join('\n') || 'No API endpoints defined'}

## Development Roadmap

### Phase 1: MVP
${c.roadmap?.phase1_mvp?.map(t => `- [ ] ${t}`).join('\n') || '- No tasks defined'}

### Phase 2: Expansion
${c.roadmap?.phase2_expansion?.map(t => `- [ ] ${t}`).join('\n') || '- No tasks defined'}

### Phase 3: Scale
${c.roadmap?.phase3_scale?.map(t => `- [ ] ${t}`).join('\n') || '- No tasks defined'}

## Security

- **Authentication**: ${c.security?.authentication || 'Not defined'}
- **Data Protection**: ${c.security?.data_protection || 'Not defined'}

## Getting Started

\`\`\`bash
# Clone the repository
git clone https://github.com/yourusername/${title.toLowerCase().replace(/\s+/g, '-')}.git

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Run the development server
npm run dev
\`\`\`

## Contributing

Contributions are welcome! Please read our contributing guidelines before submitting a PR.

## License

MIT License - see LICENSE file for details.

---

Generated with [IDEA2APP](https://idea2app.com)
`
}