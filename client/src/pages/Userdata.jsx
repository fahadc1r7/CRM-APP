import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import CustomerForm from "../components/CustomerForm";

const API = `${import.meta.env.VITE_API_URL}/customers`;

export default function Userdata() {
  const [customers, setCustomers] = useState([]);
  const [editing, setEditing] = useState(null);
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const navigate = useNavigate();

  const request = async (url, options = {}) => {
    const token = localStorage.getItem("token");
    const res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/login");
      throw new Error("Session expired. Please log in again.");
    }

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Request failed");
    return data;
  };

  useEffect(() => {
    const load = async () => {
      try {
        setCustomers(await request(API));
      } catch (err) {
        setServerError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const save = async (form) => {
    setServerError("");
    const body = JSON.stringify({
      name: form.name,
      email: form.email,
      phone: form.phone,
      company: form.company,
      status: form.status,
    });

    try {
      if (editing) {
        const updated = await request(`${API}/${editing._id}`, {
          method: "PUT",
          body,
        });
        setCustomers(customers.map((c) => (c._id === updated._id ? updated : c)));
        setEditing(null);
      } else {
        const created = await request(API, { method: "POST", body });
        setCustomers([created, ...customers]);
      }
      return true;
    } catch (err) {
      setServerError(err.message);
      return false;
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this customer?")) return;
    setServerError("");
    try {
      await request(`${API}/${id}`, { method: "DELETE" });
      setCustomers(customers.filter((c) => c._id !== id));
      if (editing?._id === id) setEditing(null);
    } catch (err) {
      setServerError(err.message);
    }
  };

    const statusColor = {
    Lead: "bg-yellow-100 text-yellow-800",
    Active: "bg-green-100 text-green-800",
    Inactive: "bg-gray-200 text-gray-700",
  }

  const normalize = (s = "") => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();

  const visible = customers.filter((c) => {
  const q = search.toLowerCase();
  const matchesText =
    c.name?.toLowerCase().includes(q) ||
    c.email?.toLowerCase().includes(q) ||
    c.company?.toLowerCase().includes(q);
  const matchesStatus =
    statusFilter === "All" || normalize(c.status) === statusFilter;
  return matchesText && matchesStatus;
});

  return (
    <div className="max-w-5xl mx-auto p-4 space-y-4">
      <h1 className="text-2xl font-bold">Customers</h1>

      <CustomerForm
        onSubmit={save}
        editing={editing}
        onCancel={() => setEditing(null)}
        serverError={serverError}
      />

      <div className="flex gap-3">
        <input placeholder="Search name, email or company" 
        value={search}
        onChange={(e)=> setSearch(e.target.value)}
        className="flex-1 border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"/>

        <select value={statusFilter}
        onChange={(e)=> setStatusFilter(e.target.value)}
        className="border-rounded px-3 py-2">

          <option>All</option>
          <option>Lead</option>
          <option>Active</option>
          <option>Inactive</option>

        </select>
      </div>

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
            {loading && (
              <tr>
                <td colSpan="6" className="p-4 text-center text-gray-500">
                  Loading...
                </td>
              </tr>
            )}

            {!loading && customers.length === 0 && (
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
                  <span className={`px-2 py-1 rounded text-xs ${statusColor[normalize(c.status)] || ""}`}>
                    {normalize(c.status)}
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex gap-3">
                    <button onClick={() => setEditing({ ...c, status: normalize(c.status) })} className="text-indigo-600">Edit</button>
                    <button onClick={() => remove(c._id)} className="text-red-600">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )












}