import ContactCard from "./ContactCard";

const UserList = ({ contacts, onDelete }) => {
  if (contacts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-gray-400">
        <span className="text-5xl mb-4">👤</span>
        <p className="text-lg font-medium">No contacts yet</p>
        <p className="text-sm mt-1">Fill in the form above to add your first contact.</p>
      </div>
    );
  }
  return (
    <section>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-semibold text-gray-800">
          Contacts
          <span className="ml-2 text-sm font-normal text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">{contacts.length}</span>
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {contacts.map((contact) => (
          <ContactCard key={contact.id} contact={contact} onDelete={onDelete} />
        ))}
      </div>
    </section>
  );
};

export default UserList;