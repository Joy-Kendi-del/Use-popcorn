import { useEffect, useState } from "react";
import"./App.css"
import Navbar from "./components/Navbar";
import Search from "./components/Search";
import NumResults from "./components/NumResults";
import Main from "./components/Main";
import Box from "./components/Box";
import MovieList from "./components/MovieList";
import WatchedMovieSummary from "./components/WatchedMovieSummary";
import WatchedMovieList from "./components/WatchedMovieList";
import MovieDetails from "./components/MovieDetails";
const tempMovieData = [
  {
    imdbID: "tt1375666",
    Title: "Inception",
    Year: "2010",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
  },
  {
    imdbID: "tt0133093",
    Title: "The Matrix",
    Year: "1999",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg",
  },
  {
    imdbID: "tt6751668",
    Title: "Parasite",
    Year: "2019",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg",
  },
];

const tempWatchedData = [
  {
    imdbID: "tt1375666",
    Title: "Inception",
    Year: "2010",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
    runtime: 148,
    imdbRating: 8.8,
    userRating: 10,
  },
  {
    imdbID: "tt0088763",
    Title: "Back to the Future",
    Year: "1985",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BZmU0M2Y1OGUtZjIxNi00ZjBkLTg1MjgtOWIyNThiZWIwYjRiXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg",
    runtime: 116,
    imdbRating: 8.5,
    userRating: 9,
  },
];


export default function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState(tempMovieData);
  const [watched, setWatched] = useState(tempWatchedData);
  const [selectedId,setSelectedId]=useState(null)
  const [isLoading,setIsLoading]=useState(false)
  const [error,setError]=useState("")
  const KEY ="f84fc31d"
  function handleSelectMovie(id){
    setSelectedId(selecteId=>id === selecteId ? null:id)

  }
  function handleCloseMovie(){

  }
  function handleAddWatched(movie){

  }
  function handleDeleteWatched(id){

  }
//   useEffect(function(){
//     console.log("After Initial Render")
//   },[])
//   useEffect(function(){
//     console.log("After Every Render")
//   })
//   useEffect(function(){
//  console.log("D")
//   },[query])
//   console.log("During Render")

useEffect(function(){
const controller=new AbortController()
async function fetchMovies(){
  setIsLoading(true)
  setError("")

  try {
    const res=await fetch(`http://www.omdbapi.com/?apikey=${KEY}&s=${query}`,{signal:controller.signal})
    if(!res.ok) throw new Error("something went wrong with fetching movies")
      const data=await res.json()
    console.log(data)
    if (data.Reponse ==="False") throw new Error ("Movie not found") 
      setMovies(data.Search)
    // setError
  } catch (err) {
    if(err.name !=="AbortError"){
      console.error(err.message)
      setError(err.message)
    }
    
  }
  finally{
    setIsLoading(false)
  }
}
fetchMovies()
return function(){
  controller.abort()
}
},[query])
  return (
    <>
      <Navbar>
    
        <Search query={query} setQuery={setQuery}/>
        <NumResults movies={movies}/>
      </Navbar>
      <Main>
        <Box>
          {isLoading && <p className="loader">Loading...</p>} 
          {error && !isLoading && <p className="error">{error}</p>}
    {!isLoading && !error && <MovieList movies={movies} onSelectMovie={handleSelectMovie}/>}
        </Box>
        <Box>
      { 
        selectedId ? <MovieDetails selectedId={selectedId} onCloseMovie={handleCloseMovie} onAddWatched={handleAddWatched} watched={watched}/> :
        <>
        
        <WatchedMovieSummary watched={watched}/>
      <WatchedMovieList watched={watched}/>
        </>
}
        </Box>
      </Main>

    </>
  );
}