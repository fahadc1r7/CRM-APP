import {Link, useNavigate } from "react-router-dom"

export default function Navbar() {
    const navigate = useNavigate()
    const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user") || "null");

    const logout = ()=>{
        localStorage.clear()
        navigate("/login")
    }

    return(
        <nav className="bg-indigo-500 text-white px-4 py-3 flex justify-between items-center">
            <Link to="/" className="font-bold text-lg ">MiniCRM</Link>
            <div className="flex gap-3 item-center text-sm">
                {token ?(
                    <>
                    <span className="hidden sm:inline">Hi, {user?.name}</span>
                    <button onClick={logout} className="bg-white text-indigo-600 px-3 py-1 rounded">Logout</button>
                    </>
                ):(
                    <>
                    <Link to="/login">Login</Link>
                    <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    )

}