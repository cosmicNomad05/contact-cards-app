import { useState } from "react";
import Header from "./components/Header";
import ContactForm from "./components/ContactForm";
import UserList from "./components/UserList";
import Footer from "./components/Footer";

function App() {
  const [contacts, setContacts] = useState([]);

  const handleAddContact = (contact) => {
    setContacts((prev) => [contact, ...prev]);
  };

  const handleDeleteContact = (id) => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-10 flex flex-col gap-10">
        <ContactForm onAddContact={handleAddContact} />
        <UserList contacts={contacts} onDelete={handleDeleteContact} />
      </main>
      <Footer />
    </div>
  );
}

export default App;