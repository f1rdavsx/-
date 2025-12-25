import Store from '../store/useStore';

function ContactList() {
  const contacts = Store((state) => state.contacts);
  const deleteContact = Store((state) => state.deleteContact);

  return (
    <ul>
      {contacts.map((contact) => (
        <li key={contact.id}>
          <strong>{contact.name}</strong> — {contact.phone}
          <button onClick={() => deleteContact(contact.id)}>
            -
          </button>
        </li>
      ))}
    </ul>
  );
}

export default ContactList;
