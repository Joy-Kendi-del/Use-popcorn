
import React, { useEffect, useState } from 'react'

function MovieDetails({selectedId,onCloseMovie,onAddWatched,watched}) {
    const [movie,setMovie]=useState({})
    const [isLoading,setIsLoading]=useState(false)
    const [error,setError]=useState("")
    const KEY ="f84fc31d"
    const {
        Title:title,
        Year:year,
        Poster:poster,
        Runtime:runtime,
        imdbRating,
        Plot:plot,
        Released:released,
        Actors:actors,
        Director:director,
        Genre:genre
    }=movie
    useEffect(function(){
        async function getMovieDetails() {
            setIsLoading(true)
            setError("")
            try {
                const res=await fetch(`http://www.omdbapi.com/?apikey=${KEY}&i=${selectedId}`)
                if(!res.ok) throw new Error("something went wrong with fetching movie details")
                    const data=await res.json()
                setMovie(data)
            } catch (err) {
                console.error(err.message)
                setError(err.message)
                
            }
            finally{
                setIsLoading(false)
            }
        }
       getMovieDetails()
    },[selectedId])

  return (
    <div className='details'>
        {isLoading ? <p className='loader'>Loading...</p> :
        <>
        <header>
            <button className='btn-back'>&larr;</button>
            <img src={poster} alt={`poster of ${title}`} />
            <div className='details-overview'>
                <h2>{title}</h2>
                <p>{released} &bull; {runtime}</p>
                <p>{genre}</p>
                <p>
                    <span>⭐</span>
                    {imdbRating} IMDb rating

                </p>
            </div>
        </header>
        <section>
            <div className='rating'>
                <button className='btn-add'>+ Add to list</button>
            </div>
            <p>
                <em>{plot}</em>
            </p>
            <p>Starring {actors}</p>
            <p>Directed by {director}</p>
        </section>
        </>
        }
    </div>
  )
}

export default MovieDetails
