const menu = [
  { title: "Apps", items: ["Ecommerce", "Chat", "Email", "Calendar", "Todo", "Social", "Contacts", "Invoices"] },
  { title: "Custom", items: ["Pages", "Authentication", "Widgets"] },
];

export default function Sidebar({ page, onSelect }) {
  return (
    <aside className="sidebar">
      {menu.map((group) => (
        <div key={group.title}>
          <h4>{group.title}</h4>
          {group.items.map((item) => (
            <button key={item} className={page === item ? "active" : ""} onClick={() => onSelect(item)}>
              {item}
            </button>
          ))}
        </div>
      ))}
    </aside>
  );
}
