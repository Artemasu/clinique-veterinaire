import { useState, useEffect } from 'react'

const API = 'http://localhost:5000'

export default function Veterinaires() {
  const [veterinaires, setVeterinaires] = useState([])
  const [form, setForm] = useState({ nom: '', prenom: '', specialite: '', email: '' })
  const [editId, setEditId] = useState(null)
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    fetch(`${API}/veterinaires`).then(r => r.json()).then(setVeterinaires)
  }, [])

  const handleSubmit = async () => {
    const method = editId ? 'PUT' : 'POST'
    const url = editId ? `${API}/veterinaires/${editId}` : `${API}/veterinaires`
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
    const data = await res.json()
    if (!res.ok) { setErreur(data.error); return }
    if (editId) {
      setVeterinaires(veterinaires.map(v => v.id === editId ? data : v))
      setEditId(null)
    } else {
      setVeterinaires([...veterinaires, data])
    }
    setForm({ nom: '', prenom: '', specialite: '', email: '' })
    setErreur('')
  }

  const handleEdit = (v) => {
    setEditId(v.id)
    setForm({ nom: v.nom, prenom: v.prenom, specialite: v.specialite, email: v.email })
  }

  const handleCancel = () => {
    setEditId(null)
    setForm({ nom: '', prenom: '', specialite: '', email: '' })
    setErreur('')
  }

  const handleDelete = async (id) => {
    const res = await fetch(`${API}/veterinaires/${id}`, { method: 'DELETE' })
    const data = await res.json()
    if (!res.ok) { setErreur(data.error); return }
    setVeterinaires(veterinaires.filter(v => v.id !== id))
    setErreur('')
  }

  return (
    <div>
      <h1>Vétérinaires</h1>
      {erreur && <p style={{ color: 'red' }}>{erreur}</p>}

      <div style={styles.card}>
        <h2>{editId ? 'Modifier le vétérinaire' : 'Ajouter un vétérinaire'}</h2>
        {['nom', 'prenom', 'specialite', 'email'].map(champ => (
          <input key={champ} placeholder={champ} value={form[champ]}
            onChange={e => setForm({ ...form, [champ]: e.target.value })}
            style={styles.input} />
        ))}
        <button onClick={handleSubmit} style={styles.btn}>{editId ? 'Enregistrer' : 'Ajouter'}</button>
        {editId && <button onClick={handleCancel} style={{ ...styles.btn, background: '#888', marginLeft: 8 }}>Annuler</button>}
      </div>

      <table style={styles.table}>
        <thead>
          <tr><th>ID</th><th>Nom</th><th>Prénom</th><th>Spécialité</th><th>Email</th><th>Modifier</th><th>Supprimer</th></tr>
        </thead>
        <tbody>
          {veterinaires.map(v => (
            <tr key={v.id}>
              <td>{v.id}</td><td>{v.nom}</td><td>{v.prenom}</td><td>{v.specialite}</td><td>{v.email}</td>
              <td><button onClick={() => handleEdit(v)} style={styles.btnEdit}>Modifier</button></td>
              <td><button onClick={() => handleDelete(v.id)} style={styles.btnDanger}>Supprimer</button></td>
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