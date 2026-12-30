export default function ItemList({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="item-list">
      {items.map((item) => (
        <li key={item.title} data-reveal>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </li>
      ))}
    </ul>
  )
}
