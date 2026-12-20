/** A set of tools and languages, drawn as slanted tags. */
export default function Tools({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="tools">
      <h4>{title}</h4>
      <ul>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}
