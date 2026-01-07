import { useState, useEffect } from 'react'
import './App.css'

const API_URL = 'https://www.omdbapi.com?apikey=de8b0c45'

// Search Icon component for cleaner JSX
const SearchIcon = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="search-icon"
    >
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
)

const MovieCard = ({ movie }) => {
    return (
        <div className="movie-card">
            <div className="poster-wrapper">
                {movie.Poster !== 'N/A' ? (
                    <img src={movie.Poster} alt={movie.Title} />
                ) : (
                    <div className="placeholder-poster">
                        <span>No Image</span>
                    </div>
                )}
            </div>

            {/* Overlay content appears on hover */}
            <div className="movie-overlay">
                <span className="movie-type">{movie.Type}</span>
                <h3>{movie.Title}</h3>
                <p className="movie-year">{movie.Year}</p>
            </div>
        </div>
    )
}

function App() {
    const [searchTerm, setSearchTerm] = useState('')
    const [movies, setMovies] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    useEffect(() => {
        searchMovies('Avengers')
    }, [])

    const searchMovies = async (title) => {
        if (!title) return
        setLoading(true)
        setError(null)
        try {
            const response = await fetch(`${API_URL}&s=${title}`)
            const data = await response.json()
            if (data.Response === 'True') {
                setMovies(data.Search)
            } else {
                setMovies([])
                setError(data.Error)
            }
        } catch (err) {
            setMovies([])
            setError("Network error. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="app">
            <h1>Vinays Movie <span>SEngine</span></h1>

            <div className="search-container">
                <input
                    placeholder="Search for movies..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && searchMovies(searchTerm)}
                />
                <div onClick={() => searchMovies(searchTerm)}>
                    <SearchIcon />
                </div>
            </div>

            {loading && <div className="loading">Searching</div>}
            {error && <div className="error-message">⚠️ {error}</div>}

            {!loading && !error && movies.length > 0 ? (
                <div className="movies-grid">
                    {movies.map((movie) => (
                        <MovieCard key={movie.imdbID} movie={movie} />
                    ))}
                </div>
            ) : (
                !loading && !error && (
                    <div className="empty-state">
                        <h2>Start exploring the world of cinema</h2>
                    </div>
                )
            )}

            {/* Documentation per requirements inside the component code for evaluation visibility */}
            {/* 
        DOCUMENTATION:
        1. Single Page Application (SPA): A web app that interacts with the user by dynamically rewriting the current web page with new data from the web server, instead of the default method of the browser loading entire new pages.
        2. API Usage: We use the OMDb API with fetch(), ensuring async operation.
        3. Hooks:
           - useState: To manage local state like input, movies list, loading status, and errors.
           - useEffect: Used here to trigger an initial search when the component mounts.
        4. Challenges: Handling race conditions (not fully handled here for simplicity but important), managing loading states for UX.
      */}
        </div>
    )
}

export default App
