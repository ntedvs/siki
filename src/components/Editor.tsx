import { useEffect, useState } from "preact/hooks"
import { useMutation, useQuery } from "convex/react"
import { api } from "../../convex/_generated/api"
import { articleHref, navigate } from "../router"
import type { ArticleDoc } from "./Article"

type Section = { heading: string; body: string }
type IbRow = { section: string; label: string; value: string }

function blocksToSections(blocks: ArticleDoc["blocks"]): Section[] {
  const sections: Section[] = []
  let current: Section | null = null
  for (const b of blocks) {
    if (b.heading) {
      current = { heading: b.heading, body: "" }
      sections.push(current)
    } else if (b.html) {
      if (!current) {
        current = { heading: "", body: "" }
        sections.push(current)
      }
      current.body += (current.body ? "\n" : "") + b.html
    }
  }
  return sections
}

function sectionsToBlocks(sections: Section[]): ArticleDoc["blocks"] {
  const blocks: ArticleDoc["blocks"] = []
  for (const s of sections) {
    const heading = s.heading.trim()
    if (heading) {
      blocks.push({ level: 2, id: heading.replace(/\s+/g, "_"), heading })
    }
    const body = s.body.trim()
    if (body) blocks.push({ html: body })
  }
  return blocks
}

export function Editor({ slug }: { slug: string }) {
  const isCreate = slug === ""
  const existing = useQuery(
    api.articles.getBySlug,
    isCreate ? "skip" : { slug },
  ) as ArticleDoc | null | undefined
  const upsert = useMutation(api.articles.upsert)

  const [loadedFor, setLoadedFor] = useState<string | null>(null)
  const [title, setTitle] = useState("")
  const [subtitle, setSubtitle] = useState("")
  const [lead, setLead] = useState("")
  const [sections, setSections] = useState<Section[]>([{ heading: "", body: "" }])
  const [hasInfobox, setHasInfobox] = useState(false)
  const [ibTitle, setIbTitle] = useState("")
  const [ibImage, setIbImage] = useState("")
  const [ibCaption, setIbCaption] = useState("")
  const [ibRows, setIbRows] = useState<IbRow[]>([])
  const [categories, setCategories] = useState("")
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  // Populate the form once per slug, after the query resolves.
  useEffect(() => {
    if (existing === undefined && !isCreate) return // still loading
    if (loadedFor === slug) return // already initialized for this target
    setLoadedFor(slug)

    if (existing) {
      setTitle(existing.title)
      setSubtitle(existing.subtitle ?? "")
      setLead(existing.lead)
      setSections(
        blocksToSections(existing.blocks).length
          ? blocksToSections(existing.blocks)
          : [{ heading: "", body: "" }],
      )
      setCategories(existing.categories.join(", "))
      if (existing.infobox) {
        setHasInfobox(true)
        setIbTitle(existing.infobox.title)
        setIbImage(existing.infobox.image ?? "")
        setIbCaption(existing.infobox.caption ?? "")
        setIbRows(
          existing.infobox.rows.map((r) => ({
            section: r.section ?? "",
            label: r.label ?? "",
            value: r.value ?? "",
          })),
        )
      }
    } else {
      // New article — prefill the title from the slug if we have one.
      setTitle(slug.replace(/_/g, " "))
    }
  }, [existing, isCreate, slug, loadedFor])

  const setSection = (i: number, patch: Partial<Section>) =>
    setSections((prev) => prev.map((s, j) => (j === i ? { ...s, ...patch } : s)))
  const addSection = () =>
    setSections((prev) => [...prev, { heading: "", body: "" }])
  const removeSection = (i: number) =>
    setSections((prev) => prev.filter((_, j) => j !== i))

  const setRow = (i: number, patch: Partial<IbRow>) =>
    setIbRows((prev) => prev.map((r, j) => (j === i ? { ...r, ...patch } : r)))
  const addRow = (kind: "field" | "section") =>
    setIbRows((prev) => [...prev, { section: "", label: "", value: "" }].map((r, j) =>
      j === prev.length && kind === "section" ? { ...r, section: "Section" } : r,
    ))
  const removeRow = (i: number) =>
    setIbRows((prev) => prev.filter((_, j) => j !== i))

  const onSave = async (e: Event) => {
    e.preventDefault()
    setError("")
    const finalSlug = existing?.slug ?? title.trim().replace(/\s+/g, "_")
    if (!finalSlug) {
      setError("Please enter a title.")
      return
    }
    const infobox =
      hasInfobox && ibTitle.trim()
        ? {
            title: ibTitle.trim(),
            image: ibImage.trim() || undefined,
            caption: ibCaption.trim() || undefined,
            rows: ibRows
              .map((r) =>
                r.section.trim()
                  ? { section: r.section.trim() }
                  : { label: r.label.trim(), value: r.value.trim() },
              )
              .filter(
                (r) =>
                  ("section" in r && r.section) ||
                  ("label" in r && (r.label || r.value)),
              ),
          }
        : undefined

    setSaving(true)
    try {
      const { slug: saved } = await upsert({
        slug: finalSlug,
        title: title.trim(),
        subtitle: subtitle.trim() || undefined,
        lead: lead.trim(),
        blocks: sectionsToBlocks(sections),
        infobox,
        categories: categories
          .split(",")
          .map((c) => c.trim())
          .filter(Boolean),
      })
      navigate(articleHref(saved))
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
      setSaving(false)
    }
  }

  if (existing === undefined && !isCreate) {
    return <p class="wp-loading">Loading…</p>
  }

  const heading = isCreate
    ? "Creating a new article"
    : existing
      ? `Editing ${existing.title}`
      : `Creating ${slug.replace(/_/g, " ")}`

  return (
    <form class="wp-editor" onSubmit={onSave}>
      <div class="wp-article-tabs">
        <div class="wp-tabs-left">
          {existing && (
            <a class="wp-tab" href={articleHref(existing.slug)}>
              Article
            </a>
          )}
        </div>
        <div class="wp-tabs-right">
          {existing && (
            <a class="wp-tab" href={articleHref(existing.slug)}>
              Read
            </a>
          )}
          <span class="wp-tab is-selected">Edit</span>
        </div>
      </div>

      <h1 class="wp-title">
        <span class="wp-title-main">{heading}</span>
      </h1>

      <p class="wp-editor-notice">
        You are editing Sikipedia. HTML is allowed in the body fields (e.g.{" "}
        <code>&lt;b&gt;</code>, <code>&lt;i&gt;</code>, and links like{" "}
        <code>&lt;a href="/wiki/Sun"&gt;Sun&lt;/a&gt;</code>).
      </p>

      {error && <p class="wp-editor-error">{error}</p>}

      <label class="wp-field">
        <span class="wp-field-label">Title</span>
        <input
          class="wp-input"
          value={title}
          onInput={(e) => setTitle((e.target as HTMLInputElement).value)}
          placeholder="Article title"
          required
        />
      </label>

      <label class="wp-field">
        <span class="wp-field-label">Lead (intro paragraphs)</span>
        <textarea
          class="wp-textarea"
          rows={5}
          value={lead}
          onInput={(e) => setLead((e.target as HTMLTextAreaElement).value)}
          placeholder="<p><b>Title</b> is …</p>"
        />
      </label>

      <fieldset class="wp-fieldset">
        <legend>Sections</legend>
        {sections.map((s, i) => (
          <div class="wp-section-edit" key={i}>
            <div class="wp-section-edit-head">
              <input
                class="wp-input"
                value={s.heading}
                onInput={(e) =>
                  setSection(i, { heading: (e.target as HTMLInputElement).value })
                }
                placeholder="Section heading (e.g. History)"
              />
              <button
                type="button"
                class="wp-btn-remove"
                onClick={() => removeSection(i)}
                aria-label="Remove section"
              >
                Remove
              </button>
            </div>
            <textarea
              class="wp-textarea"
              rows={4}
              value={s.body}
              onInput={(e) =>
                setSection(i, { body: (e.target as HTMLTextAreaElement).value })
              }
              placeholder="<p>Section text…</p>"
            />
          </div>
        ))}
        <button type="button" class="wp-btn" onClick={addSection}>
          + Add section
        </button>
      </fieldset>

      <fieldset class="wp-fieldset">
        <legend>
          <label class="wp-inline-check">
            <input
              type="checkbox"
              checked={hasInfobox}
              onChange={(e) =>
                setHasInfobox((e.target as HTMLInputElement).checked)
              }
            />
            Infobox
          </label>
        </legend>
        {hasInfobox && (
          <div class="wp-infobox-edit">
            <label class="wp-field">
              <span class="wp-field-label">Infobox title</span>
              <input
                class="wp-input"
                value={ibTitle}
                onInput={(e) => setIbTitle((e.target as HTMLInputElement).value)}
              />
            </label>
            <div class="wp-field-row">
              <label class="wp-field">
                <span class="wp-field-label">Image (emoji)</span>
                <input
                  class="wp-input"
                  value={ibImage}
                  onInput={(e) => setIbImage((e.target as HTMLInputElement).value)}
                  placeholder="🌍"
                />
              </label>
              <label class="wp-field">
                <span class="wp-field-label">Caption</span>
                <input
                  class="wp-input"
                  value={ibCaption}
                  onInput={(e) =>
                    setIbCaption((e.target as HTMLInputElement).value)
                  }
                />
              </label>
            </div>
            <span class="wp-field-label">Rows</span>
            {ibRows.map((r, i) => (
              <div class="wp-ibrow-edit" key={i}>
                {r.section ? (
                  <input
                    class="wp-input wp-ibrow-section"
                    value={r.section}
                    onInput={(e) =>
                      setRow(i, { section: (e.target as HTMLInputElement).value })
                    }
                    placeholder="Section label"
                  />
                ) : (
                  <>
                    <input
                      class="wp-input"
                      value={r.label}
                      onInput={(e) =>
                        setRow(i, { label: (e.target as HTMLInputElement).value })
                      }
                      placeholder="Label"
                    />
                    <input
                      class="wp-input"
                      value={r.value}
                      onInput={(e) =>
                        setRow(i, { value: (e.target as HTMLInputElement).value })
                      }
                      placeholder="Value"
                    />
                  </>
                )}
                <button
                  type="button"
                  class="wp-btn-remove"
                  onClick={() => removeRow(i)}
                >
                  ✕
                </button>
              </div>
            ))}
            <div class="wp-ibrow-actions">
              <button type="button" class="wp-btn" onClick={() => addRow("field")}>
                + Field
              </button>
              <button
                type="button"
                class="wp-btn"
                onClick={() => addRow("section")}
              >
                + Section header
              </button>
            </div>
          </div>
        )}
      </fieldset>

      <label class="wp-field">
        <span class="wp-field-label">Categories (comma-separated)</span>
        <input
          class="wp-input"
          value={categories}
          onInput={(e) => setCategories((e.target as HTMLInputElement).value)}
          placeholder="Planets, Astronomy"
        />
      </label>

      <div class="wp-editor-actions">
        <button type="submit" class="wp-btn wp-btn-primary" disabled={saving}>
          {saving ? "Saving…" : "Save changes"}
        </button>
        <a
          class="wp-btn"
          href={existing ? articleHref(existing.slug) : "/wiki/Earth"}
        >
          Cancel
        </a>
      </div>
    </form>
  )
}
