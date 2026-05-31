import { useEffect, useState } from "preact/hooks"

export type Route =
  | { name: "article"; slug: string }
  | { name: "edit"; slug: string }
  | { name: "search"; term: string }
  | { name: "home" }

function parse(): Route {
  const path = decodeURIComponent(window.location.pathname)
  const params = new URLSearchParams(window.location.search)
  if (path === "/" || path === "") return { name: "home" }
  if (path === "/wiki/Special:Search" || path === "/search") {
    return { name: "search", term: params.get("search") ?? params.get("q") ?? "" }
  }
  // Blank-slate "create a new article" page.
  if (path === "/wiki/Special:CreateArticle") {
    return { name: "edit", slug: "" }
  }
  if (path.startsWith("/wiki/")) {
    const slug = path.slice("/wiki/".length)
    if (params.get("action") === "edit") return { name: "edit", slug }
    return { name: "article", slug }
  }
  return { name: "home" }
}

/** Navigate without a full page reload. Slugs use `_` for spaces, like MediaWiki. */
export function navigate(to: string) {
  window.history.pushState({}, "", to)
  window.dispatchEvent(new PopStateEvent("popstate"))
  window.scrollTo(0, 0)
}

export function articleHref(slug: string) {
  return `/wiki/${slug}`
}

export function editHref(slug: string) {
  return slug ? `/wiki/${slug}?action=edit` : "/wiki/Special:CreateArticle"
}

export function searchHref(term: string) {
  return `/wiki/Special:Search?search=${encodeURIComponent(term)}`
}

/** Reactive current route. Also intercepts internal <a href="/wiki/…"> clicks. */
export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(parse)

  useEffect(() => {
    const onPop = () => setRoute(parse())
    window.addEventListener("popstate", onPop)

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey)
        return
      const anchor = (e.target as HTMLElement)?.closest?.("a")
      if (!anchor) return
      const href = anchor.getAttribute("href")
      if (!href || !href.startsWith("/")) return // external / new-tab links untouched
      e.preventDefault()
      navigate(href)
    }
    document.addEventListener("click", onClick)

    return () => {
      window.removeEventListener("popstate", onPop)
      document.removeEventListener("click", onClick)
    }
  }, [])

  return route
}
