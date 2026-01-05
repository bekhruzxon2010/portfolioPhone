import { useState } from "react"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="nav">
      <h2>MyPortfolio</h2>

      <button className="menu" onClick={() => setOpen(!open)}>
        ☰
      </button>

      <ul className={open ? "nav-links open" : "nav-links"}>
        <li>Home</li>
        <li>Projects</li>
        <li>Contact</li>
      </ul>
    </nav>
  )
}
