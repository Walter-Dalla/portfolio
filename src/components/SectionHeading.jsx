// Sem `title`, o próprio eyebrow é o título da seção (recebe a tag e o `id`).
export function SectionHeading({ eyebrow, title, as: Tag = 'h2', id }) {
  if (!title) {
    return (
      <div className="section-heading">
        <Tag className="eyebrow" id={id}>
          {eyebrow}
        </Tag>
      </div>
    )
  }
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <Tag className="section-title" id={id}>
        {title}
      </Tag>
    </div>
  )
}
