import { useState } from 'react';
import Store from '../store/useStore';

function Contact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const Contact = Store((state) => state.Contact);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !phone) return;

    Contact({
      id: Date.now(),
      name,
      phone,
    });

    setName('');
    setPhone('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Имя"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Телефон"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <button type="submit">Добавить</button>
    </form>
  );
}

export default Contact;
