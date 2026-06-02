import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Proprietaires from './pages/Proprietaires'
import DetailProprietaire from './pages/DetailProprietaire'
import Animaux from './pages/Animaux'
import DetailAnimal from './pages/DetailAnimal'
import Veterinaires from './pages/Veterinaires'
import Consultations from './pages/Consultations'

export default function App() {
  return (
    <BrowserRouter>
      <nav style={styles.nav}>
        <Link style={styles.link} to="/">Propriétaires</Link>
        <Link style={styles.link} to="/animaux">Animaux</Link>
        <Link style={styles.link} to="/veterinaires">Vétérinaires</Link>
        <Link style={styles.link} to="/consultations">Consultations</Link>
      </nav>
      <div style={styles.content}>
        <Routes>
          <Route path="/" element={<Proprietaires />} />
          <Route path="/proprietaires/:id" element={<DetailProprietaire />} />
          <Route path="/animaux" element={<Animaux />} />
          <Route path="/animaux/:id" element={<DetailAnimal />} />
          <Route path="/veterinaires" element={<Veterinaires />} />
          <Route path="/consultations" element={<Consultations />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

const styles = {
  nav: { background: '#2c7a7b', padding: '12px 24px', display: 'flex', gap: '24px' },
  link: { color: 'white', textDecoration: 'none', fontWeight: 'bold' },
  content: { padding: '24px' }
}