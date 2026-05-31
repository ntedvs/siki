type InfoboxData = {
  title: string
  image?: string
  caption?: string
  rows: Array<{ section?: string; label?: string; value?: string }>
}

export function Infobox({ data }: { data: InfoboxData }) {
  return (
    <table class="wp-infobox">
      <tbody>
        <tr>
          <th class="wp-infobox-title" colSpan={2}>
            {data.title}
          </th>
        </tr>
        {data.image && (
          <tr>
            <td class="wp-infobox-image" colSpan={2}>
              <span class="wp-infobox-emoji">{data.image}</span>
              {data.caption && <div class="wp-infobox-caption">{data.caption}</div>}
            </td>
          </tr>
        )}
        {data.rows.map((row, i) =>
          row.section ? (
            <tr key={i}>
              <th class="wp-infobox-section" colSpan={2}>
                {row.section}
              </th>
            </tr>
          ) : (
            <tr key={i}>
              <th class="wp-infobox-label">{row.label}</th>
              <td class="wp-infobox-value">{row.value}</td>
            </tr>
          ),
        )}
      </tbody>
    </table>
  )
}
