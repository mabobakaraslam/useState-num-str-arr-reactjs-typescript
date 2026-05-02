// File: page.tsx located in app-name/src/componenet/Navbar/

import { Link } from "react-router-dom";

export default function page() {
  return (
    <div style={{ backgroundColor: "green", color: "white" }}>
        <Link to="/">Home</Link>
        <Link to="/diary">Diary</Link>
        <Link to="/login-user">Login</Link>
 
        <a href="/register-user">Register</a>
    </div>
  )
}