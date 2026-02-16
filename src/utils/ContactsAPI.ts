export interface Contact {
  id: string;
  name: string;
  handle: string;
  avatarURL: string;
}

interface DatabaseData {
  contacts: Contact[];
}

interface Database {
  [token: string]: DatabaseData;
}

const db: Database = {};

const defaultData: DatabaseData = {
  contacts: [
    {
      id: "richard",
      name: "Richard Kalehoff",
      handle: "@richardkalehoff",
      avatarURL: "richard.jpg",
    },
    {
      id: "karen",
      name: "Karen Isgrigg",
      handle: "@karen_isgrigg",
      avatarURL: "karen.jpg",
    },
    {
      id: "tyler",
      name: "Tyler McGinnis",
      handle: "@tylermcginnis",
      avatarURL: "tyler.jpg",
    },
  ],
};

let token: string = localStorage.token;
if (!token) token = localStorage.token = Math.random().toString(36).slice(-8);

const getDataForToken = (): DatabaseData => {
  let data = db[token];

  data ??= db[token] = structuredClone(defaultData);

  return data;
};

const addContact = (contact: Partial<Contact>): Contact => {
  if (!contact.id) {
    contact.id = Math.random().toString(36).substr(-8);
  }

  getDataForToken().contacts.push(contact as Contact);

  return contact as Contact;
};

const removeContact = (id: string): { contact: Contact | undefined } => {
  const data = getDataForToken();
  const contact = data.contacts.find((c) => c.id === id);

  if (contact) {
    data.contacts = data.contacts.filter((c) => c !== contact);
  }

  return { contact };
};

export const getAll = (): Promise<Contact[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(getDataForToken().contacts);
    }, 200);
  });
};

export const remove = (contact: Contact): Promise<Contact | undefined> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(removeContact(contact.id).contact);
    }, 200);
  });
};

export const create = (body: Partial<Contact>): Promise<Contact> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(addContact(body));
    }, 200);
  });
};
