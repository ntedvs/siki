type TocItem = { id: string; heading: string; level: number }

export function Toc({ items }: { items: TocItem[] }) {
  if (items.length === 0) return null
  return (
    <nav class="wp-toc" aria-label="Contents">
      <h2 class="wp-toc-heading">Contents</h2>
      <ul>
        <li class="wp-toc-top">
          <a href="#">(Top)</a>
        </li>
        {items.map((item, i) => (
          <li key={item.id} class={`wp-toc-l${item.level}`}>
            <a href={`#${item.id}`}>
              <span class="wp-toc-num">{i + 1}</span>
              <span class="wp-toc-text">{item.heading}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
