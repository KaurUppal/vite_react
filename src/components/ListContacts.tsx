import { useState, type ChangeEvent, type FC } from "react";
import { Link } from "react-router-dom";

interface Contact {
  id: string;
  name: string;
  handle: string;
  avatarURL: string;
}

interface ListContactsProps {
  contacts: Contact[];
  onDeleteContact: (contact: Contact) => void;
}

const ListContacts: FC<ListContactsProps> = ({ contacts, onDeleteContact }) => {
  const [query, setQuery] = useState<string>("");

  const updateQuery = (query: string): void => {
    setQuery(query.trim());
  };

  const clearQuery = (): void => {
    updateQuery("");
  };

  const showingContacts =
    query === ""
      ? contacts
      : contacts.filter((c) =>
          c.name.toLowerCase().includes(query.toLowerCase())
        );

  return (
    <div className="list-contacts">
      <div className="list-contacts-top">
        <input
          className="search-contacts"
          type="text"
          placeholder="Search Contacts"
          value={query}
          onChange={(event: ChangeEvent<HTMLInputElement>) => updateQuery(event.target.value)}
        />
        <Link to="/create" className="add-contact">
          Add Contact
        </Link>
      </div>

      {showingContacts.length !== contacts.length && (
        <div className="showing-contacts">
          <span>
            Now showing {showingContacts.length} of {contacts.length}
          </span>
          <button onClick={clearQuery}>Show all</button>
        </div>
      )}

      <ol className="contact-list">
        {showingContacts.map((contact) => (
          <li key={contact.id} className="contact-list-item">
            <div
              className="contact-avatar"
              style={{
                backgroundImage: `url(${contact.avatarURL})`,
              }}
            ></div>
            <div className="contact-details">
              <p>{contact.name}</p>
              <p>{contact.handle}</p>
            </div>
            <button
              onClick={() => onDeleteContact(contact)}
              className="contact-remove"
            >
              Remove
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default ListContacts;
