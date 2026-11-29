import { useState, useEffect } from "react";

const empty = { name: "", email: "", phone: "", company: "", status: "Lead" };

export default function CustomerForm({
  onSubmit,
  editing,
  onCancel,
  serverError,
}) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(editing || empty);
    setErrors({});
  }, [editing]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Enter a valid email";
    if (!/^[0-9+\-\s]{7,15}$/.test(form.phone))
      err.phone = "Enter a valid phone number";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

   const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const ok = await onSubmit(form);
    if (ok && !editing) setForm(empty);
  };

  const input =
    "w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded shadow grid gap-3 sm:grid-cols-2"
    >
      <div>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          className={input}
        />
        {errors.name && (
          <p className="text-red-500 text-xs mt-1">{errors.name}</p>
        )}
      </div>

      <div>
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className={input}
        />
        {errors.email && (
          <p className="text-red-500 text-xs mt-1">{errors.email}</p>
        )}
      </div>

      <div>
        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          className={input}
        />
        {errors.phone && (
          <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
        )}
      </div>

      <input
        name="company"
        placeholder="Company (optional)"
        value={form.company || ""}
        onChange={handleChange}
        className={input}
      />

      <select
        name="status"
        value={form.status}
        onChange={handleChange}
        className={input}
      >
        <option>Lead</option>
        <option>Active</option>
        <option>Inactive</option>
      </select>

      <div className="flex gap-2">
        <button className="bg-indigo-600 text-white px-4 py-2 rounded flex-1 hover:bg-indigo-700">
          {editing ? "Update Customer" : "Add Customer"}
        </button>
        {editing && (
          <button
            type="button"
            onClick={onCancel}
            className="border px-4 py-2 rounded"
          >
            Cancel
          </button>
        )}
      </div>

      {serverError && (
        <p className="text-red-500 text-sm sm:col-span-2">{serverError}</p>
      )}
    </form>
  );
}