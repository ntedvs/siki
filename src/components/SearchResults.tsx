import { useQuery } from "convex/react"
import { api } from "../../convex/_generated/api"
import { articleHref, editHref } from "../router"

export function SearchResults({ term }: { term: string }) {
  const results = useQuery(api.articles.search, term.trim() ? { term } : "skip")

  return (
    <div class="wp-article">
      <h1 class="wp-title">
        <span class="wp-title-main">Search results</span>
      </h1>
      <div class="wp-body-content">
        <p class="wp-search-summary">
          {term.trim() === ""
            ? "Enter a search term above."
            : results === undefined
              ? "Searching…"
              : `Results for “${term}” (${results.length})`}
        </p>
        <ul class="wp-search-results">
          {results?.map((r) => (
            <li key={r.slug}>
              <a class="wp-result-title" href={articleHref(r.slug)}>
                {r.title}
              </a>
              <p class="wp-result-snippet">{r.snippet}</p>
            </li>
          ))}
        </ul>
        {results && results.length === 0 && term.trim() !== "" && (
          <p>
            There were no results matching the query. You can{" "}
            <a class="new" href={editHref(term.trim().replace(/\s+/g, "_"))}>
              create the page
            </a>{" "}
            "{term}".
          </p>
        )}
      </div>
    </div>
  )
}
