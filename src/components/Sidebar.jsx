import { Link } from 'react-router-dom'

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/create" className="nav-link">Create a Crewmate!</Link>
        <Link to="/gallery" className="nav-link">Crewmate Gallery</Link>
      </nav>
      {/* Swap this emoji for an <img> if you add an astronaut logo to /public */}
      <div className="sidebar-logo">🚀</div>
    </aside>
  )
}