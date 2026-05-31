import { Infobox } from "./Infobox"
import { editHref } from "../router"

type Block = {
  level?: number
  id?: string
  heading?: string
  html?: string
}

export type ArticleDoc = {
  slug: string
  title: string
  subtitle?: string
  lead: string
  blocks: Block[]
  infobox?: Parameters<typeof Infobox>[0]["data"]
  categories: string[]
  lastModified: string
}

function HeadingBlock({ block }: { block: Block }) {
  const Tag = `h${block.level ?? 2}` as "h2"
  return (
    <Tag id={block.id} class="wp-section-heading">
      {block.heading}
    </Tag>
  )
}

export function Article({ article }: { article: ArticleDoc }) {
  return (
    <article class="wp-article">
      <div class="wp-article-tabs">
        <div class="wp-tabs-left">
          <span class="wp-tab is-selected">Article</span>
          <span class="wp-tab">Talk</span>
        </div>
        <div class="wp-tabs-right">
          <span class="wp-tab is-selected">Read</span>
          <a class="wp-tab" href={editHref(article.slug)}>
            Edit
          </a>
          <span class="wp-tab">View history</span>
          <span class="wp-tab wp-tab-tools">Tools ▾</span>
        </div>
      </div>

      <h1 class="wp-title">
        <span class="wp-title-main">{article.title}</span>
      </h1>
      <div class="wp-title-sub">From Wikipedia, the free encyclopedia</div>

      <div class="wp-body-content">
        {article.infobox && <Infobox data={article.infobox} />}

        <div class="wp-lead" dangerouslySetInnerHTML={{ __html: article.lead }} />

        {article.blocks.map((block, i) =>
          block.heading ? (
            <HeadingBlock key={i} block={block} />
          ) : (
            <div key={i} dangerouslySetInnerHTML={{ __html: block.html ?? "" }} />
          ),
        )}

        <div class="wp-catlinks">
          <span class="wp-catlinks-label">Categories</span>
          <span class="wp-catlinks-colon">:</span>
          <ul>
            {article.categories.map((c) => (
              <li key={c}>
                <a href={`/wiki/Category:${c.replace(/ /g, "_")}`}>{c}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <footer class="wp-article-footer">
        <p>
          This page was last edited on {article.lastModified}.
        </p>
        <p>
          Text is available under the{" "}
          <a href="/wiki/Wikipedia">
            Creative Commons Attribution-ShareAlike License
          </a>
          ; additional terms may apply.
        </p>
      </footer>
    </article>
  )
}
