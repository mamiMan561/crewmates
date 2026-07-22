import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../client'

const COLORS = ['Red', 'Green', 'Blue', 'Purple', 'Yellow', 'Orange', 'Pink', 'Rainbow']

export default function CreateCrewmate() {
    const [name, setName] = useState('')
    const [speed, setSpeed] = useState('')
    const [color, setColor] = useState('')
    const navigate = useNavigate()

    const createCrewmate = async () => {
    if (!name || !speed || !color) {
        alert('Please fill out name, speed, and color!')
        return
    }
    const { data, error } = await supabase
        .from('crewmates')
        .insert({ name, speed: parseFloat(speed), color })
        .select()               // returns the inserted row so you can confirm it worked

    if (error) {
        console.error('Insert failed:', error)
        alert('Insert failed: ' + error.message)
        return
    }
    console.log('Inserted:', data)
    navigate('/gallery')
    }

    return (
    <div className="form-page">
        <h1>Create a New Crewmate</h1>

        <div className="form-grid">
        <div className="form-card">
            <h2>Name:</h2>
            <input
            type="text"
            placeholder="Enter crewmate's name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            />
        </div>

        <div className="form-card">
            <h2>Speed (mph):</h2>
            <input
            type="number"
            placeholder="Enter speed in mph"
            value={speed}
            onChange={(e) => setSpeed(e.target.value)}
            />
        </div>

        <div className="form-card">
            <h2>Color:</h2>
            {COLORS.map((c) => (
            <label key={c} className="radio-row">
                <input
                type="radio"
                name="color"
                value={c}
                checked={color === c}
                onChange={(e) => setColor(e.target.value)}
                />
                {c}
            </label>
            ))}
        </div>
        </div>

        <button className="btn" onClick={createCrewmate}>Create Crewmate</button>
    </div>
    )
}