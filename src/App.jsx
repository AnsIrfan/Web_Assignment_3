import { useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import ContactCard from "./components/ContactCard.jsx";
import ProfileModal from "./components/ProfileModal.jsx";
import contacts from "./data/contacts.js";

export default function App() {
  const [page, setPage] = useState("Contacts");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const filtered = contacts.filter((c) =>
    (c.name + " " + c.city).toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="layout">
      <Sidebar page={page} onSelect={setPage} />

      <main className="main">
        <div className="top">
          <h1>{page}</h1>
          {page === "Contacts" && (
            <input placeholder="Search by name or city" value={search} onChange={(e) => setSearch(e.target.value)} />
          )}
        </div>

        {page !== "Contacts" ? (
          <p>The {page} page has no content yet.</p>
        ) : filtered.length === 0 ? (
          <p>No contacts match your search.</p>
        ) : (
          <div className="grid">
            {filtered.map((c) => (
              <ContactCard key={c.id} contact={c} onView={setSelected} />
            ))}
          </div>
        )}
      </main>

      {selected && <ProfileModal contact={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
