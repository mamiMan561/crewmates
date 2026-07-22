export default function HomePage() {
  return (
    <div className="home">
      <h1>Welcome to the Crewmate Creator!</h1>
      <p className="home-subtitle">
        Here is where you can create your very own set of crewmates before
        sending them off into space!
      </p>
      {/* Drop the Among Us group/UFO image here if you want the exact look */}
      <div className="home-art">🛸</div>
    </div>
  )
}