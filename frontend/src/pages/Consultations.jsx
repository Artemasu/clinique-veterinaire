import { useState, useEffect } from 'react'

const API = 'http://localhost:5000'

export default function Consultations() {
  const [consultations, setConsultations] = useState([])
  const [animaux, setAnimaux] = useState([])
  const [veterinaires, setVeterinaires] = useState([])
  const [form, setForm] = useState({ animal_id: '', veterinaire_id: '', date: '', motif: '', diagnostic: '', traitement: '', tarif: '' })
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    fetch(`${API}/consultations`).then(r => r.json()).then(setConsultations)
    fetch(`${API}/animaux`).then(r => r.json()).then(setAnimaux)
    fetch(`${API}/veterinaires`).then(r => r.json()).then(setVeterinaires)
  }, [])

  const handleSubmit = async () => {
    const res = await fetch(`${API}/consultations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
    const data = await res.json()
    if (!res.ok) { setErreur(data.error); return }
    setConsultations([...consultations, data])
    setForm({ animal_id: '', veterinaire_id: '', date: '', motif: '', diagnostic: '', traitement: '', tarif: '' })
    setErreur('')
  }

  const handleDelete = async (id) => {
    await fetch(`${API}/consultations/${id}`, { method: 'DELETE' })
    setConsultations(consultations.filter(c => c.id !== id))
  }

  return (
    <div>
      <h1>Consultations</h1>
      {erreur && <p style={{ color: 'red' }}>{erreur}</p>}

      <div style={styles.card}>
        <h2>Nouvelle consultation</h2>
        <select value={form.animal_id} onChange={e => setForm({ ...form, animal_id: e.target.value })} style={styles.input}>
          <option value="">-- Animal --</option>
          {animaux.map(a => <option key={a.id} value={a.id}>{a.nom}</option>)}
        </select>
        <select value={form.veterinaire_id} onChange={e => setForm({ ...form, veterinaire_id: e.target.value })} style={styles.input}>
          <option value="">-- Vétérinaire --</option>
          {veterinaires.map(v => <option key={v.id} value={v.id}>{v.prenom} {v.nom}</option>)}
        </select>
        <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} style={styles.input} />
        {['motif', 'diagnostic', 'traitement'].map(champ => (
          <input key={champ} placeholder={champ} value={form[champ]}
            onChange={e => setForm({ ...form, [champ]: e.target.value })} style={styles.input} />
        ))}
        <input type="number" placeholder="Tarif (€)" value={form.tarif}
          onChange={e => setForm({ ...form, tarif: e.target.value })} style={styles.input} />
        <button onClick={handleSubmit} style={styles.btn}>Enregistrer</button>
      </div>

      <table style={styles.table}>
        <thead><tr><th>Animal</th><th>Vétérinaire</th><th>Date</th><th>Motif</th><th>Tarif</th><th>Supprimer</th></tr></thead>
        <tbody>
          {consultations.map(c => (
            <tr key={c.id}>
              <td>{animaux.find(a => a.id === c.animal_id)?.nom || c.animal_id}</td>
              <td>{veterinaires.find(v => v.id === c.veterinaire_id)?.nom || c.veterinaire_id}</td>
              <td>{c.date}</td><td>{c.motif}</td><td>{c.tarif} €</td>
              <td><button onClick={() => handleDelete(c.id)} style={styles.btnDanger}>Supprimer</button></td>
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
  btnDanger: { background: '#c0392b', color: 'white', padding: '4px 10px', border: 'none', borderRadius: 4, cursor: 'pointer' },
  table: { width: '100%', borderCollapse: 'collapse' }
}