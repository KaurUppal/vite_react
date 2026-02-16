import { Link } from "react-router-dom";
import { type FC, useState } from "react";
import ImageInput from "./ImageInput";

interface ContactFormData {
  avatarURL: string;
  name: string;
  handle: string;
}

interface CreateContactProps {
  onCreateContact?: (values: ContactFormData) => void;
}

const CreateContact: FC<CreateContactProps> = ({ onCreateContact }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    handle: "",
    avatarURL: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (onCreateContact) {
      onCreateContact(formData);
    }

    // Reset form
    setFormData({
      name: "",
      handle: "",
      avatarURL: "",
    });
  };

  return (
    <div>
      <Link className="close-create-contact" to="/">
        Close
      </Link>
      <form onSubmit={handleSubmit} className="create-contact-form">
        <ImageInput
          className="create-contact-avatar-input"
          name="avatarURL"
          maxHeight={64}
        />
        <div className="create-contact-details">
          <input 
            type="text" 
            name="name" 
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
          />
          <input 
            type="text" 
            name="handle" 
            placeholder="Handle"
            value={formData.handle}
            onChange={handleChange}
          />
          <button>Add Contact</button>
        </div>
      </form>
    </div>
  );
};

export default CreateContact;
