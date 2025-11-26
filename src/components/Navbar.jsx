import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="bg-red-600 p-4 text-white flex justify-between">
      <div className="text-lg font-bold">🍽️ RestoKita</div>
      <div className="space-x-4">
        <Link to="/">Beranda</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/about">Tentang Kami</Link>
        <Link to="/contact">Kontak</Link>
      </div>
    </nav>
  )
}
