import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const API = 'http://localhost:5000'

export default function Animaux() {
  const [animaux, setAnimaux] = useState([])
  const [proprietaires, setProprietaires] = useState([])
  const [form, setForm] = useState({ proprietaire_id: '', nom: '', espece: '', race: '', date_naissance: '', poids_kg: '' })
  const [editId, setEditId] = useState(null)
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    fetch(`${API}/animaux`).then(r => r.json()).then(setAnimaux)
    fetch(`${API}/proprietaires`).then(r => r.json()).then(setProprietaires)
  }, [])

  const handleSubmit = async () => {
    const method = editId ? 'PUT' : 'POST'
    const url = editId ? `${API}/animaux/${editId}` : `${API}/animaux`
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
    const data = await res.json()
    if (!res.ok) { setErreur(data.error); return }
    if (editId) {
      setAnimaux(animaux.map(a => a.id === editId ? data : a))
      setEditId(null)
    } else {
      setAnimaux([...animaux, data])
    }
    setForm({ proprietaire_id: '', nom: '', espece: '', race: '', date_naissance: '', poids_kg: '' })
    setErreur('')
  }

  const handleEdit = (a) => {
    setEditId(a.id)
    setForm({ proprietaire_id: a.proprietaire_id, nom: a.nom, espece: a.espece, race: a.race, date_naissance: a.date_naissance, poids_kg: a.poids_kg })
  }

  const handleCancel = () => {
    setEditId(null)
    setForm({ proprietaire_id: '', nom: '', espece: '', race: '', date_naissance: '', poids_kg: '' })
    setErreur('')
  }

  const handleDelete = async (id) => {
    const res = await fetch(`${API}/animaux/${id}`, { method: 'DELETE' })
    const data = await res.json()
    if (!res.ok) { setErreur(data.error); return }
    setAnimaux(animaux.filter(a => a.id !== id))
  }

  return (
    <div>
      <h1>Animaux</h1>
      {erreur && <p style={{ color: 'red' }}>{erreur}</p>}

      <div style={styles.card}>
        <h2>{editId ? "Modifier l'animal" : 'Ajouter un animal'}</h2>
        <select value={form.proprietaire_id} onChange={e => setForm({ ...form, proprietaire_id: e.target.value })} style={styles.input}>
          <option value="">-- Propriétaire --</option>
          {proprietaires.map(p => <option key={p.id} value={p.id}>{p.prenom} {p.nom}</option>)}
        </select>
        {['nom', 'espece', 'race'].map(champ => (
          <input key={champ} placeholder={champ} value={form[champ]}
            onChange={e => setForm({ ...form, [champ]: e.target.value })} style={styles.input} />
        ))}
        <input type="date" value={form.date_naissance}
          onChange={e => setForm({ ...form, date_naissance: e.target.value })} style={styles.input} />
        <input type="number" placeholder="Poids (kg)" value={form.poids_kg}
          onChange={e => setForm({ ...form, poids_kg: e.target.value })} style={styles.input} />
        <button onClick={handleSubmit} style={styles.btn}>{editId ? 'Enregistrer' : 'Ajouter'}</button>
        {editId && <button onClick={handleCancel} style={{ ...styles.btn, background: '#888', marginLeft: 8 }}>Annuler</button>}
      </div>

      <table style={styles.table}>
        <thead>
          <tr><th>ID</th><th>Nom</th><th>Espèce</th><th>Race</th><th>Propriétaire ID</th><th>Détail</th><th>Modifier</th><th>Supprimer</th></tr>
        </thead>
        <tbody>
          {animaux.map(a => (
            <tr key={a.id}>
              <td>{a.id}</td><td>{a.nom}</td><td>{a.espece}</td><td>{a.race}</td>
              <td>{proprietaires.find(p => p.id === a.proprietaire_id)?.id || '—'}</td>
              <td><Link to={`/animaux/${a.id}`}>Voir</Link></td>
              <td><button onClick={() => handleEdit(a)} style={styles.btnEdit}>Modifier</button></td>
              <td><button onClick={() => handleDelete(a.id)} style={styles.btnDanger}>Supprimer</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const styles = {
  card: { background: '#f0f4f4', padding: 16, borderRadius: 8, marginBottom: 24, maxWidth: 500 },
  input: { display: 'block', margin: '8px 0', padding: 8, width: '100%' },
  btn: { background: '#2c7a7b', color: 'white', padding: '8px 16px', border: 'none', borderRadius: 4, cursor: 'pointer' },
  btnEdit: { background: '#e67e22', color: 'white', padding: '4px 10px', border: 'none', borderRadius: 4, cursor: 'pointer' },
  btnDanger: { background: '#c0392b', color: 'white', padding: '4px 10px', border: 'none', borderRadius: 4, cursor: 'pointer' },
  table: { width: '100%', borderCollapse: 'collapse' }
}