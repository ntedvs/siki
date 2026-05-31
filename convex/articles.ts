import { v } from "convex/values"
import { mutation, query } from "./_generated/server"
import { SEED_ARTICLES } from "./seedData"

// Validators mirroring the schema, reused by the upsert mutation.
const blockValidator = v.object({
  level: v.optional(v.number()),
  id: v.optional(v.string()),
  heading: v.optional(v.string()),
  html: v.optional(v.string()),
})
const infoboxValidator = v.object({
  title: v.string(),
  image: v.optional(v.string()),
  caption: v.optional(v.string()),
  rows: v.array(
    v.object({
      section: v.optional(v.string()),
      label: v.optional(v.string()),
      value: v.optional(v.string()),
    }),
  ),
})

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
]

function nowStamp(): string {
  const d = new Date()
  const hh = String(d.getUTCHours()).padStart(2, "0")
  const mm = String(d.getUTCMinutes()).padStart(2, "0")
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}, at ${hh}:${mm} (UTC)`
}

// A lightweight projection of an article used by search results and link
// previews — avoids shipping the full body when we only need a summary.
function summarize(doc: {
  slug: string
  title: string
  lead: string
}) {
  // Strip tags from the lead and clamp to a short snippet.
  const text = doc.lead.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim()
  return {
    slug: doc.slug,
    title: doc.title,
    snippet: text.length > 220 ? text.slice(0, 220).trimEnd() + "…" : text,
  }
}

export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("articles")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique()
  },
})

export const list = query({
  args: {},
  handler: async (ctx) => {
    const docs = await ctx.db.query("articles").take(100)
    return docs
      .map((d) => ({ slug: d.slug, title: d.title }))
      .sort((a, b) => a.title.localeCompare(b.title))
  },
})

export const search = query({
  args: { term: v.string() },
  handler: async (ctx, args) => {
    const term = args.term.trim()
    if (term === "") return []
    const docs = await ctx.db
      .query("articles")
      .withSearchIndex("search_title", (q) => q.search("title", term))
      .take(8)
    return docs.map(summarize)
  },
})

export const random = query({
  args: {},
  handler: async (ctx) => {
    // Small dataset: read the slugs and let the caller pick. Deterministic
    // randomness lives on the client so this query stays cacheable.
    const docs = await ctx.db.query("articles").take(100)
    return docs.map((d) => d.slug)
  },
})

// Create a new article or fully update an existing one, keyed by slug.
// This backs the in-app editor. `lastModified` is stamped server-side.
export const upsert = mutation({
  args: {
    slug: v.string(),
    title: v.string(),
    subtitle: v.optional(v.string()),
    lead: v.string(),
    blocks: v.array(blockValidator),
    infobox: v.optional(infoboxValidator),
    categories: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    const slug = args.slug.trim()
    if (slug === "") throw new Error("An article needs a title.")

    const doc = {
      slug,
      title: args.title.trim() || slug.replace(/_/g, " "),
      subtitle: args.subtitle,
      lead: args.lead,
      blocks: args.blocks,
      infobox: args.infobox,
      categories: args.categories,
      lastModified: nowStamp(),
    }

    const existing = await ctx.db
      .query("articles")
      .withIndex("by_slug", (q) => q.eq("slug", slug))
      .unique()
    if (existing) {
      await ctx.db.replace(existing._id, doc)
    } else {
      await ctx.db.insert("articles", doc)
    }
    return { slug }
  },
})

// Idempotently load the seed articles. Safe to call repeatedly — it patches
// existing rows by slug rather than inserting duplicates.
export const seed = mutation({
  args: {},
  handler: async (ctx) => {
    let inserted = 0
    let updated = 0
    for (const article of SEED_ARTICLES) {
      const existing = await ctx.db
        .query("articles")
        .withIndex("by_slug", (q) => q.eq("slug", article.slug))
        .unique()
      if (existing) {
        await ctx.db.replace(existing._id, article)
        updated++
      } else {
        await ctx.db.insert("articles", article)
        inserted++
      }
    }
    return { inserted, updated }
  },
})
