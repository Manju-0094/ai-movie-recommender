import { useState } from 'react'
import './App.css'

function App() {
  const [searchTerm, setSearchTerm] = useState("")
  const [movies, setMovies] = useState([])

  const searchMovies = async () => {
    if (searchTerm === "") return
    // Abhi fake data dikha rahe hain, kal API lagayenge
    setMovies([
      { title: "Inception", year: "2010" },
      { title: "Interstellar", year: "2014" },
      { title: "Dangal", year: "2016" }
    ])
  }

  return (
    <div style={{ 
      minHeight: "100vh", 
      padding: "40px",
      backgroundColor: "#1a1a1a",
      color: "white",
      fontFamily: "Arial" 
    }}>
      <h1 style={{ textAlign: "center" }}>🎬 AI Movie Recommender</h1>
      
      <div style={{ display: "flex", gap: "10px", justifyContent: "center", margin: "30px 0" }}>
        <input 
          type="text" 
          placeholder="Movie naam likho..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: "10px", fontSize: "16px", width: "300px" }}
        />
        <button onClick={searchMovies} style={{ padding: "10px 20px", cursor: "pointer" }}>
          Search Karo
        </button>
      </div>

      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        {movies.map((movie, index) => (
          <div key={index} style={{ 
            border: "1px solid #61dafb", 
            padding: "15px", 
            margin: "10px 0",
            borderRadius: "8px"
          }}>
            <h3>{movie.title}</h3>
            <p>Year: {movie.year}</p>
          </div>
        ))}
      </div>

      <p style={{ textAlign: "center", marginTop: "40px", color: "#61dafb" }}>
        2020 ka gap khatam. 2026 mein coding wapas chalu ✅
      </p>
    </div>
  )
}

export default App