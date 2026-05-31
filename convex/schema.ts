import { defineSchema, defineTable } from "convex/server"
import { v } from "convex/values"

// A single content block within an article section. `html` is trusted seed
// content rendered verbatim — this is a UI clone, not a wiki editor, so we
// don't accept user-authored markup.
const block = v.object({
  // Heading level: 2 = section, 3 = subsection, etc. Body blocks omit it.
  level: v.optional(v.number()),
  // Anchor id + visible heading text (only present on heading blocks).
  id: v.optional(v.string()),
  heading: v.optional(v.string()),
  // Rendered HTML for a paragraph / list / table body block.
  html: v.optional(v.string()),
})

export default defineSchema({
  articles: defineTable({
    slug: v.string(),
    title: v.string(),
    // Short parenthetical / pronunciation shown under the title, optional.
    subtitle: v.optional(v.string()),
    // The lead paragraph(s) shown above the first heading.
    lead: v.string(),
    // Ordered content blocks (headings + body). Bounded seed content.
    blocks: v.array(block),
    // Right-rail infobox.
    infobox: v.optional(
      v.object({
        title: v.string(),
        image: v.optional(v.string()),
        caption: v.optional(v.string()),
        rows: v.array(
          v.object({
            // A full-width section label inside the infobox (e.g. "Orbit").
            section: v.optional(v.string()),
            label: v.optional(v.string()),
            value: v.optional(v.string()),
          }),
        ),
      }),
    ),
    categories: v.array(v.string()),
    lastModified: v.string(),
  })
    .index("by_slug", ["slug"])
    .searchIndex("search_title", { searchField: "title" }),
})
