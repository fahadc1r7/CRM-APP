import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const API = "import.meta.env.VITE_API_URL"

export default function Login(){
  const [form , setForm] = useState({email:"",password:""})
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState("")
  const [loading, setLoading]= useState(false)
  const navigate = useNavigate()


  const handleChange = (e)=>{
    setForm({...form,[e.target.name]:e.target.value})
  }

  const validate = ()=>{
    const err = {}
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Enter a valid email";
    if (!form.password) err.password = "Password is required";
    setErrors(err);
    return Object.keys(err).length === 0;
  }



  const handleSubmit = async (e) => {
    e.preventDefault()
    setServerError("")
    if(!validate()) return

    try{
      setLoading(true)
      const res = await fetch(`${API}/auth/login`, {
        method:"POST",
        headers: { "Content-Type": "application/json" },
        body:JSON.stringify(form),
      })

      const data = await res.json()

      if (!res.ok){
        setServerError(data.message || "Login failed")
        return
      }

      localStorage.setItem("token", data.token)
      localStorage.setItem("user", JSON.stringify(data.user))
      navigate("/")
    }catch{
      setServerError("Cannot reach the server. is it running?")
    }finally{
      setLoading(false)
    }
  }

  const input =
    "w-full border rounded px-3 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-400";

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow w-full max-w-sm space-y-3"
      >
        <h2 className="text-2xl font-bold text-center">Login</h2>

        {serverError && (
          <p className="text-red-600 text-sm text-center">{serverError}</p>
        )}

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
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className={input}
          />
          {errors.password && (
            <p className="text-red-500 text-xs mt-1">{errors.password}</p>
          )}
        </div>

        <button
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-sm text-center">
          Don't have an account?{" "}
          <Link to="/register" className="text-indigo-600">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}