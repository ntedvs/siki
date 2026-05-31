import { articleHref, editHref } from "../router"

// Static navigation, matching Wikipedia's Vector 2022 main menu groupings.
const NAV = [
  {
    heading: null,
    links: [
      { label: "Main page", href: "/" },
      { label: "Contents", href: articleHref("Wikipedia") },
      { label: "Current events", href: articleHref("Wikipedia") },
      { label: "Random article", href: articleHref("Earth") },
      { label: "Create article", href: editHref("") },
      { label: "About Wikipedia", href: articleHref("Wikipedia") },
      { label: "Contact us", href: articleHref("Wikipedia") },
    ],
  },
  {
    heading: "Contribute",
    links: [
      { label: "Help", href: articleHref("Wikipedia") },
      { label: "Learn to edit", href: articleHref("Wikipedia") },
      { label: "Community portal", href: articleHref("Wikipedia") },
      { label: "Recent changes", href: articleHref("Wikipedia") },
      { label: "Upload file", href: articleHref("Wikipedia") },
    ],
  },
]

export function Sidebar({ collapsed }: { collapsed: boolean }) {
  return (
    <nav class={`wp-mainmenu${collapsed ? " is-collapsed" : ""}`} aria-label="Main menu">
      <div class="wp-mainmenu-inner">
        {NAV.map((group, i) => (
          <div class="wp-menu-group" key={i}>
            {group.heading && <h3 class="wp-menu-heading">{group.heading}</h3>}
            <ul>
              {group.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  )
}
