import { useEffect, useState } from "preact/hooks"
import { useQuery } from "convex/react"
import { api } from "../convex/_generated/api"
import { editHref, useRoute } from "./router"
import { Header } from "./components/Header"
import { Sidebar } from "./components/Sidebar"
import { Toc } from "./components/Toc"
import { Footer } from "./components/Footer"
import { Article, type ArticleDoc } from "./components/Article"
import { SearchResults } from "./components/SearchResults"
import { Editor } from "./components/Editor"

function tocOf(article: ArticleDoc | null | undefined) {
  if (!article) return []
  return article.blocks
    .filter((b) => b.heading && b.id && (b.level ?? 2) === 2)
    .map((b) => ({ id: b.id!, heading: b.heading!, level: b.level ?? 2 }))
}

function ArticlePage({ slug }: { slug: string }) {
  const article = useQuery(api.articles.getBySlug, { slug }) as
    | ArticleDoc
    | null
    | undefined

  useEffect(() => {
    const name = article?.title ?? slug.replace(/_/g, " ")
    document.title = `${name} - Sikipedia`
  }, [article, slug])

  if (article === undefined) {
    return (
      <div class="wp-content-cols">
        <div class="wp-toc-rail" />
        <div class="wp-content-main">
          <p class="wp-loading">Loading…</p>
        </div>
      </div>
    )
  }

  if (article === null) {
    return (
      <div class="wp-content-cols">
        <div class="wp-toc-rail" />
        <div class="wp-content-main">
          <h1 class="wp-title">
            <span class="wp-title-main">{slug.replace(/_/g, " ")}</span>
          </h1>
          <div class="wp-body-content">
            <p>
              Sikipedia does not have an article with this exact name. You can{" "}
              <a class="new" href={editHref(slug)}>
                create this page
              </a>
              , or try <a href="/wiki/Earth">searching</a> for alternatives.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div class="wp-content-cols">
      <div class="wp-toc-rail">
        <Toc items={tocOf(article)} />
      </div>
      <div class="wp-content-main">
        <Article article={article} />
      </div>
    </div>
  )
}

export function App() {
  const route = useRoute()
  const [menuCollapsed, setMenuCollapsed] = useState(false)

  useEffect(() => {
    if (route.name === "search") {
      document.title = `Search results for "${route.term}" - Sikipedia`
    } else if (route.name === "edit") {
      document.title = route.slug
        ? `Editing ${route.slug.replace(/_/g, " ")} - Sikipedia`
        : "Create a new article - Sikipedia"
    }
    // Article/home titles are set by ArticlePage once the article loads.
  }, [route])

  return (
    <div class="wp-root">
      <Header onToggleMenu={() => setMenuCollapsed((c) => !c)} />
      <div class="wp-page">
        <Sidebar collapsed={menuCollapsed} />
        <main class="wp-page-main">
          {route.name === "search" ? (
            <div class="wp-content-cols">
              <div class="wp-toc-rail" />
              <div class="wp-content-main">
                <SearchResults term={route.term} />
              </div>
            </div>
          ) : route.name === "edit" ? (
            <div class="wp-content-cols">
              <div class="wp-toc-rail" />
              <div class="wp-content-main">
                <Editor slug={route.slug} />
              </div>
            </div>
          ) : (
            <ArticlePage slug={route.name === "article" ? route.slug : "Earth"} />
          )}
          <Footer />
        </main>
      </div>
    </div>
  )
}
