import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'

const API = 'http://localhost:5000'

export default function DetailAnimal() {
  const { id } = useParams()
  const [animal, setAnimal] = useState(null)

  useEffect(() => {
    fetch(`${API}/animaux/${id}`)
      .then(r => r.json())
      .then(setAnimal)
  }, [id])

  if (!animal) return <p>Chargement...</p>

  return (
    <div>
      <h1>{animal.nom}</h1>
      <p>Espèce : {animal.espece} | Race : {animal.race}</p>
      <p>Naissance : {animal.date_naissance} | Poids : {animal.poids_kg} kg</p>
      <h2>Historique des consultations ({animal.consultations?.length})</h2>
      {animal.consultations?.length === 0 && <p>Aucune consultation.</p>}
      {animal.consultations?.map(c => (
        <div key={c.id} style={styles.card}>
          <p><strong>Date :</strong> {c.date}</p>
          <p><strong>Motif :</strong> {c.motif}</p>
          <p><strong>Diagnostic :</strong> {c.diagnostic}</p>
          <p><strong>Traitement :</strong> {c.traitement}</p>
          <p><strong>Tarif :</strong> {c.tarif} €</p>
        </div>
      ))}
    </div>
  )
}

const styles = {
  card: { background: '#f9f9f9', border: '1px solid #ddd', padding: 12, borderRadius: 8, marginBottom: 12 }
}