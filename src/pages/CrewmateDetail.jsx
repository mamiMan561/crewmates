import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../client'

export default function CrewmateDetail() {
  const { id } = useParams()
  const [crewmate, setCrewmate] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchCrewmate = async () => {
      const { data } = await supabase
        .from('crewmates')
        .select()
        .eq('id', id)
        .single()
      setCrewmate(data)
    }
    fetchCrewmate()
  }, [id])

  if (!crewmate) return <div className="detail"><h1>Loading...</h1></div>

  const speed = Number(crewmate.speed)
  const message =
    speed < 3
      ? 'You may want to find a Crewmate with more speed, this one is kind of slow 😬'
      : 'Nice! This Crewmate has some serious speed 🚀'

  return (
    <div className="detail">
      <h1>Crewmate: {crewmate.name}</h1>
      <h1>Stats:</h1>
      <h3>Color: {crewmate.color}</h3>
      <h3>Speed: {speed.toFixed(1)} mph</h3>
      <p className="detail-message">{message}</p>
      <button className="btn" onClick={() => navigate(`/edit/${crewmate.id}`)}>
        Wanna edit this Crewmate?
      </button>
    </div>
  )
}