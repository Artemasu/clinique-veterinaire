import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'

const API = 'http://localhost:5000'

export default function DetailProprietaire() {
  const { id } = useParams()
  const [data, setData] = useState(null)

  useEffect(() => {
    fetch(`${API}/proprietaires/${id}`)
      .then(r => r.json())
      .then(setData)
  }, [id])

  if (!data) return <p>Chargement...</p>

  return (
    <div>
      <h1>{data.prenom} {data.nom}</h1>
      <p>Email : {data.email}</p>
      <p>Téléphone : {data.telephone}</p>
      <p>Adresse : {data.adresse}</p>
      <h2>Animaux ({data.animaux?.length})</h2>
      <ul>
        {data.animaux?.map(a => (
          <li key={a.id}>{a.nom} — {a.espece} ({a.race})</li>
        ))}
      </ul>
    </div>
  )
}