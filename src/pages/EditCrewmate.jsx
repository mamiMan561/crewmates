import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../client'

const COLORS = ['Red', 'Green', 'Blue', 'Purple', 'Yellow', 'Orange', 'Pink', 'Rainbow']

export default function EditCrewmate() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [crewmate, setCrewmate] = useState(null)
  const [name, setName] = useState('')
  const [speed, setSpeed] = useState('')
  const [color, setColor] = useState('')

  useEffect(() => {
    const fetchCrewmate = async () => {
      const { data } = await supabase
        .from('crewmates')
        .select()
        .eq('id', id)
        .single()
      setCrewmate(data)
      if (data) {
        setName(data.name)
        setSpeed(data.speed)
        setColor(data.color)
      }
    }
    fetchCrewmate()
  }, [id])

  const updateCrewmate = async () => {
    await supabase
      .from('crewmates')
      .update({ name, speed: parseFloat(speed), color })
      .eq('id', id)
    navigate('/gallery')
  }

  const deleteCrewmate = async () => {
    await supabase.from('crewmates').delete().eq('id', id)
    navigate('/gallery')
  }

  if (!crewmate) return <div className="form-page"><h1>Loading...</h1></div>

  return (
    <div className="form-page">
      <h1>Update Your Crewmate :)</h1>

      <div className="current-info">
        <h3>Current Crewmate Info:</h3>
        <p>Name: {crewmate.name}, Speed: {Number(crewmate.speed).toFixed(1)}, Color: {crewmate.color}</p>
      </div>

      <div className="form-grid">
        <div className="form-card">
          <h2>Name:</h2>
          <input type="text" placeholder="Enter crewmate's name"
            value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="form-card">
          <h2>Speed (mph):</h2>
          <input type="number" placeholder="Enter speed in mph"
            value={speed} onChange={(e) => setSpeed(e.target.value)} />
        </div>
        <div className="form-card">
          <h2>Color:</h2>
          {COLORS.map((c) => (
            <label key={c} className="radio-row">
              <input type="radio" name="color" value={c}
                checked={color === c} onChange={(e) => setColor(e.target.value)} />
              {c}
            </label>
          ))}
        </div>
      </div>

      <div className="button-row">
        <button className="btn" onClick={updateCrewmate}>Update Crewmate</button>
        <button className="btn" onClick={deleteCrewmate}>Delete Crewmate</button>
      </div>
    </div>
  )
}