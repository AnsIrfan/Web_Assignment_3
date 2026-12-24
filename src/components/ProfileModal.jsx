export default function ProfileModal({ contact, onClose }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <img className="avatar" src={contact.photo} alt={contact.name} />
        <h3>{contact.name}</h3>
        <p>{contact.role}</p>
        <p>{contact.email}</p>
        <p>{contact.phone}</p>
        <p>{contact.city}</p>
        <button className="btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
