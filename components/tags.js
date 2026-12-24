export function Tags({ items }) {
  return (
    <div className="tags">
      {items.map((t, i) => (
        <span key={i}>{t}</span>
      ))}
    </div>
  )
}
