export default function ContactCard({ contact, onView }) {
  return (
    <div className="card">
      <img className="avatar" src={contact.photo} alt={contact.name} />
      <h3>{contact.name}</h3>
      <p>📍 {contact.city}</p>
      <p>📞 {contact.phone}</p>
      <button className="btn" onClick={() => onView(contact)}>View Profile</button>
    </div>
  );
}
