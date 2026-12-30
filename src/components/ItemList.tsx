import Icon, { type IconName } from "./Icon"

export default function ItemList({ items, icons }: { items: { title: string; text: string }[]; icons: IconName[] }) {
  return (
    <ul className="item-list">
      {items.map((item, index) => (
        <li key={item.title} data-reveal>
          <Icon name={icons[index]} />
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </li>
      ))}
    </ul>
  )
}
