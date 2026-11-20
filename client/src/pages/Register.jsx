import { useState } from "react";
import { Link } from "react-router-dom";

 export default function Register() {
  const [form, setForm]= useState({name:"", email:"", password:""})
  const [errors, setErrors]= useState({})

  const handleChange = (e)=>{
    setForm({ ...form, [e.target.name]: e.target.value})
  }

  const validate = ()=>{
    const err = {}
    if (!form.name.trim()) err.name = "Name is required"
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Enter a valid email"
    if (form.password.length < 6) err.password = "Password must be at least 6 characters"
    setErrors(err)
    return Object.keys(err).length === 0
  }

  const handleSubmit = (e)=>{
   e.preventDefault()
   if (validate()) return
   console.log("Validate form, ready to send :", form) 
  }

  const input =   "w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow w-full max-w-sm space-y-3">

        <h2 className="text-2xl font-bold text-center">Register</h2>
      
      <div>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} className={input} />
        {errors.name && <p className="text-red-500 text-xs-mt-1">{errors.name}</p>}
      </div>

      <div>
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} className={input} />
        {errors.email && <p className="text-red-500 text-xs-mt-1">{errors.email}</p>}
      </div>

      <div>
        <input name="password" placeholder="Password" value={form.password} onChange={handleChange} className={input} />
        {errors.password && <p className="text-red-500 text-xs-mt-1">{errors.password}</p>}
      </div>

      <button className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">Register</button>

      <p className="text-sm text-center">
        Already have an account?{""}
        <Link to="/login" className="text-indigo-600">Login</Link>
      </p>
      
      </form>
    </div>
  )

 }