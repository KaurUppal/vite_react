import { useState, useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import ListContacts from "./components/ListContacts";
import CreateContact from "./components/CreateContact";
import * as ContactsAPI from "./utils/ContactsAPI";
import { type Contact } from "./utils/ContactsAPI";

import "./App.css";

interface ContactFormData {
  avatarURL: string;
  name: string;
  handle: string;
}

function App() {
  const [contacts, setContacts] = useState<Contact[]>([]);

  useEffect(() => {
    const getContacts = async () => {
      const allContacts = await ContactsAPI.getAll();
      setContacts(allContacts);
    };
    getContacts();
  }, []);

  const createContact = (contact: ContactFormData) => {
    ContactsAPI.create(contact).then((contact) => {
      setContacts([contact, ...contacts]);
    });
  };

  const deleteContact = (contact: Contact) => {
    ContactsAPI.remove(contact).then(() => {
      setContacts(contacts.filter((c) => c.id !== contact.id));
    });
  };

  return (
    <Routes>
      <Route path="/" element={<ListContacts contacts={contacts} onDeleteContact={deleteContact} />} />
      <Route
        path="/create"
        element={
          <CreateContact
            onCreateContact={createContact}
          />
        }
      />
    </Routes>
  );
}

export default App;
