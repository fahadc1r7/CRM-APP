import { useState } from "react";
import CustomerForm from "../components/CustomerForm";

export default function Userdata() {
  const [customers, setCustomers] = useState([]);
  const [editing, setEditing] = useState(null);

  // add and update
  const save = (form) => {
    if (editing) {
      setCustomers(
        customers.map((c) => (c._id === editing._id ? { ...c, ...form } : c))
      );
      setEditing(null);
    } else {
      setCustomers([{ ...form, _id: String(Date.now()) }, ...customers]);
    }
  };

  // delete
  const remove = (id) => {
    if (!window.confirm("Delete this customer?")) return;
    setCustomers(customers.filter((c) => c._id !== id));
    if (editing?._id === id) setEditing(null);
  };

  const statusColor = {
    Lead: "bg-yellow-100 text-yellow-800",
    Active: "bg-green-100 text-green-800",
    Inactive: "bg-gray-200 text-gray-700",
  };

  return (
    <div className="max-w-5xl mx-auto p-4 space-y-4">
      <h1 className="text-2xl font-bold">Customers</h1>

      <CustomerForm
        onSubmit={save}
        editing={editing}
        onCancel={() => setEditing(null)}
      />

      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-100">
            <tr>
              {["Name", "Email", "Phone", "Company", "Status", "Actions"].map((h) => (
                <th key={h} className="p-3">{h}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {customers.length === 0 && (
              <tr>
                <td colSpan="6" className="p-4 text-center text-gray-500">
                  No customers yet
                </td>
              </tr>
            )}

            {customers.map((c) => (
              <tr key={c._id} className="border-t">
                <td className="p-3">{c.name}</td>
                <td className="p-3">{c.email}</td>
                <td className="p-3">{c.phone}</td>
                <td className="p-3">{c.company}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-xs ${statusColor[c.status]}`}>
                    {c.status}
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex gap-3">
                    <button onClick={() => setEditing(c)} className="text-indigo-600">Edit</button>
                    <button onClick={() => remove(c._id)} className="text-red-600">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}