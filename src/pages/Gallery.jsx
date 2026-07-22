import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../client'
import CrewmateCard from '../components/CrewmateCard'

export default function Gallery() {
  const [crewmates, setCrewmates] = useState([])

  useEffect(() => {
    const fetchCrewmates = async () => {
    const { data, error } = await supabase
        .from('crewmates')
        .select()
        .order('created_at', { ascending: false })

    if (error) console.error('Fetch failed:', error)
    setCrewmates(data || [])
    }
    fetchCrewmates()
  }, [])

  return (
    <div className="gallery">
      <h1>Your Crewmate Gallery!</h1>

      {crewmates.length === 0 ? (
        <div className="empty-state">
          <p>You haven't made a crewmate yet!</p>
          <Link to="/create" className="btn">Create one here!</Link>
        </div>
      ) : (
        <div className="card-grid">
          {crewmates.map((c) => (
            <CrewmateCard key={c.id} crewmate={c} />
          ))}
        </div>
      )}
    </div>
  )
}