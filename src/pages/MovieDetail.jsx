import { useParams } from 'react-router-dom'

import {useState , useEffect} from 'react'
import { DiVim } from 'react-icons/di'

export default function MovieDetail() {

    
    const { id } = useParams()
    const [movie , setMovie] = useState(null)
    

    const fetchMovie = async(movieID) => {
        console.log('movieId:', movieID);
        const API_KEY= "216bead5";
        const url= `https://www.omdbapi.com/?apikey=${API_KEY}&i=${movieID}`;
        const response = await fetch(url);
        const data = await response.json();
        console.log(data);
        setMovie(data);
    }

    useEffect(() => {
        fetchMovie(id);
    },[])

  return (
    <div>
        {movie && 
            <div className='detail-container'>
                <img className='detail-movie-img' src={movie.Poster} alt="" /> 
                <div className='detail-plot-container'>
                    <h1 className='detail-movie-name'>{movie.Title}</h1>
                    <p className='detail-movie-plot'>{movie.Plot}</p>
                    <div className='detail-btn-container'>
                        <button className='watch-btn'>Watch Movie</button>
                        <button className='my-list-btn'>+  Add To My List</button>
                    </div>
                </div>
            </div>
        }
    </div>
  )
    
}
