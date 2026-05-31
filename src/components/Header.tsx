import { useRef, useState } from "preact/hooks"
import { useQuery } from "convex/react"
import { api } from "../../convex/_generated/api"
import { Logo } from "./Logo"
import { articleHref, navigate, searchHref } from "../router"

export function Header({ onToggleMenu }: { onToggleMenu: () => void }) {
  const [term, setTerm] = useState("")
  const [open, setOpen] = useState(false)
  const blurTimer = useRef<number | undefined>(undefined)

  const suggestions = useQuery(
    api.articles.search,
    term.trim().length > 0 ? { term } : "skip",
  )

  const submit = (e: Event) => {
    e.preventDefault()
    setOpen(false)
    if (term.trim()) navigate(searchHref(term.trim()))
  }

  return (
    <header class="wp-header">
      <div class="wp-header-inner">
        <button class="wp-hamburger" onClick={onToggleMenu} aria-label="Main menu">
          <span />
          <span />
          <span />
        </button>

        <Logo />

        <form class="wp-search" role="search" onSubmit={submit}>
          <div class="wp-search-box">
            <svg class="wp-search-icon" viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12.2 13.6a7 7 0 1 1 1.4-1.4l5.4 5.4-1.4 1.4-5.4-5.4ZM8 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z"
              />
            </svg>
            <input
              class="wp-search-input"
              type="search"
              placeholder="Search Wikipedia"
              value={term}
              onInput={(e) => {
                setTerm((e.target as HTMLInputElement).value)
                setOpen(true)
              }}
              onFocus={() => setOpen(true)}
              onBlur={() => {
                blurTimer.current = window.setTimeout(() => setOpen(false), 150)
              }}
            />
            {open && suggestions && suggestions.length > 0 && (
              <ul class="wp-suggestions">
                {suggestions.map((s) => (
                  <li key={s.slug}>
                    <a
                      href={articleHref(s.slug)}
                      onMouseDown={() => window.clearTimeout(blurTimer.current)}
                      onClick={() => setOpen(false)}
                    >
                      <span class="wp-suggest-title">{s.title}</span>
                      <span class="wp-suggest-snippet">{s.snippet}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <button type="submit" class="wp-search-button">
            Search
          </button>
        </form>

        <nav class="wp-header-links">
          <a class="wp-donate" href="/wiki/Wikipedia">
            Donate
          </a>
          <a class="wp-create" href="/wiki/Wikipedia">
            Create account
          </a>
          <a href="/wiki/Wikipedia">Log in</a>
          <button class="wp-tools-toggle" aria-label="Personal tools">
            ⋯
          </button>
        </nav>
      </div>
    </header>
  )
}
