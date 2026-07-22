import { useNavigate } from 'react-router-dom'

const glowColors = {
  Red: '#ff4d4d', Green: '#4caf50', Blue: '#3b82f6', Purple: '#9c27b0',
  Yellow: '#ffeb3b', Orange: '#ff9800', Pink: '#ff69b4', Rainbow: '#8b5cf6',
}

export default function CrewmateCard({ crewmate }) {
  const navigate = useNavigate()
  const glow = glowColors[crewmate.color] || '#888'

  return (
    <div
      className="crewmate-card"
      style={{ boxShadow: `0 0 25px 5px ${glow}` }}
      onClick={() => navigate(`/crewmate/${crewmate.id}`)} // click card -> detail
    >
      <div className="crewmate-icon">👾</div>
      <p><strong>Name of Crewmate:</strong> <span className="pill">{crewmate.name}</span></p>
      <p><strong>Speed of Crewmate:</strong> <span className="pill">{Number(crewmate.speed).toFixed(1)} mph</span></p>
      <p><strong>Color of Crewmate:</strong> <span className="pill">{crewmate.color}</span></p>
      <button
        className="btn"
        onClick={(e) => {
          e.stopPropagation() // don't trigger the card's navigate
          navigate(`/edit/${crewmate.id}`)
        }}
      >
        Edit Crewmate
      </button>
    </div>
  )
}