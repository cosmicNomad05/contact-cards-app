import { useState } from "react";
import InputField from "./InputField";

const INITIAL_STATE = {
  firstName: "", lastName: "", email: "",
  phone: "", company: "", city: "",
};

const ContactForm = ({ onAddContact }) => {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.firstName.trim() || !formData.lastName.trim() || !formData.email.trim()) {
      setError("First name, last name, and email are required.");
      return;
    }
    onAddContact({ ...formData, id: Date.now() });
    setFormData(INITIAL_STATE);
  };

  return (
    <section className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
      <h2 className="text-xl font-semibold text-gray-800 mb-5">Add New Contact</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <InputField label="First Name" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="John" required />
          <InputField label="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Doe" required />
          <InputField label="Email" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" required />
          <InputField label="Phone" type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" />
          <InputField label="Company" name="company" value={formData.company} onChange={handleChange} placeholder="Acme Inc." />
          <InputField label="City" name="city" value={formData.city} onChange={handleChange} placeholder="New York" />
        </div>
        {error && (
          <p className="mt-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2">{error}</p>
        )}
        <button type="submit" className="mt-5 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg transition cursor-pointer">
          + Add Contact
        </button>
      </form>
    </section>
  );
};

export default ContactForm;