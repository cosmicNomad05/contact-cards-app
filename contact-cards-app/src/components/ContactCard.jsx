import Avatar from "./Avatar";

const ContactCard = ({ contact, onDelete }) => {
  const { id, firstName, lastName, email, phone, company, city } = contact;
  return (
    <article className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col gap-4 hover:shadow-md transition-shadow">
      <div className="flex items-center gap-4">
        <Avatar firstName={firstName} lastName={lastName} />
        <div className="min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 truncate">{firstName} {lastName}</h3>
          {company && <p className="text-sm text-indigo-600 font-medium truncate">{company}</p>}
        </div>
      </div>
      <ul className="flex flex-col gap-2 text-sm text-gray-600">
        <li className="flex items-center gap-2"><span>✉️</span><a href={`mailto:${email}`} className="truncate hover:text-indigo-600">{email}</a></li>
        {phone && <li className="flex items-center gap-2"><span>📞</span><a href={`tel:${phone}`} className="truncate hover:text-indigo-600">{phone}</a></li>}
        {city && <li className="flex items-center gap-2"><span>📍</span><span>{city}</span></li>}
      </ul>
      <button onClick={() => onDelete(id)} className="mt-auto self-end text-xs text-red-400 hover:text-red-600 hover:bg-red-50 px-3 py-1 rounded-lg transition cursor-pointer">
        Remove
      </button>
    </article>
  );
};

export default ContactCard;