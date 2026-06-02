import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const API = 'http://localhost:5000'

export default function Proprietaires() {
  const [proprietaires, setProprietaires] = useState([])
  const [form, setForm] = useState({ nom: '', prenom: '', email: '', telephone: '', adresse: '' })
  const [editId, setEditId] = useState(null)
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    fetch(`${API}/proprietaires`)
      .then(r => r.json())
      .then(setProprietaires)
      .catch(() => setErreur('Erreur de connexion au serveur'))
  }, [])

  const handleSubmit = async () => {
    const method = editId ? 'PUT' : 'POST'
    const url = editId ? `${API}/proprietaires/${editId}` : `${API}/proprietaires`
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
    const data = await res.json()
    if (!res.ok) { setErreur(data.error); return }
    if (editId) {
      setProprietaires(proprietaires.map(p => p.id === editId ? data : p))
      setEditId(null)
    } else {
      setProprietaires([...proprietaires, data])
    }
    setForm({ nom: '', prenom: '', email: '', telephone: '', adresse: '' })
    setErreur('')
  }

  const handleEdit = (p) => {
    setEditId(p.id)
    setForm({ nom: p.nom, prenom: p.prenom, email: p.email, telephone: p.telephone, adresse: p.adresse })
  }

  const handleCancel = () => {
    setEditId(null)
    setForm({ nom: '', prenom: '', email: '', telephone: '', adresse: '' })
    setErreur('')
  }

  const handleDelete = async (id) => {
    const res = await fetch(`${API}/proprietaires/${id}`, { method: 'DELETE' })
    const data = await res.json()
    if (!res.ok) { setErreur(data.error); return }
    setProprietaires(proprietaires.filter(p => p.id !== id))
    setErreur('')
  }

  return (
    <div>
      <h1>Propriétaires</h1>
      {erreur && <p style={{ color: 'red' }}>{erreur}</p>}

      <div style={styles.card}>
        <h2>{editId ? 'Modifier le propriétaire' : 'Ajouter un propriétaire'}</h2>
        {['nom', 'prenom', 'email', 'telephone', 'adresse'].map(champ => (
          <input key={champ} placeholder={champ} value={form[champ]}
            onChange={e => setForm({ ...form, [champ]: e.target.value })}
            style={styles.input} />
        ))}
        <button onClick={handleSubmit} style={styles.btn}>{editId ? 'Enregistrer' : 'Ajouter'}</button>
        {editId && <button onClick={handleCancel} style={{ ...styles.btn, background: '#888', marginLeft: 8 }}>Annuler</button>}
      </div>

      <table style={styles.table}>
        <thead>
          <tr><th>ID</th><th>Nom</th><th>Prénom</th><th>Email</th><th>Téléphone</th><th>Animaux</th><th>Détail</th><th>Modifier</th><th>Supprimer</th></tr>
        </thead>
        <tbody>
          {proprietaires.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td><td>{p.nom}</td><td>{p.prenom}</td><td>{p.email}</td>
              <td>{p.telephone}</td><td>{p.nb_animaux}</td>
              <td><Link to={`/proprietaires/${p.id}`}>Voir</Link></td>
              <td><button onClick={() => handleEdit(p)} style={styles.btnEdit}>Modifier</button></td>
              <td><button onClick={() => handleDelete(p.id)} style={styles.btnDanger}>Supprimer</button></td>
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