

import { useState , useEffect , useRef } from "react";
import Card from "../components/Card";
import NavBar from "../components/NavBar";
import Filter from "../components/Filter";
import { useSearchParams } from 'react-router-dom'

function Home() {

  const [movie , setMovie] = useState([]);
  const [isLoading , setIsLoading] = useState(false);
  const [isLoadingMore , setIsLoadingMore] = useState(false);
  const [error , setError] = useState(null);
  const page = useRef(1);
  const currentSearch = useRef('hello');
  const [searchParams] = useSearchParams()
  const search = searchParams.get('search')

  
  const fetchMovie = async (movieName , append = false) => {
    setError(null);
    if(!append){
      setIsLoadingMore(false);
      setIsLoading(true);
    }
    else{
      setIsLoadingMore(true);
      setIsLoading(false);
    }
    currentSearch.current = movieName;
    const API_KEY= "216bead5";
    const url= `https://www.omdbapi.com/?apikey=${API_KEY}&s=${movieName}&page=${page.current}`;
    const response = await fetch(url);
    const data = await response.json();
    if(data.Response === 'False'){
      setError(data.Error);
      setMovie([]);
      setIsLoading(false);
      return
    }
    console.log(data);
    if(append){
     setMovie(m => [...m , ...data.Search]); 
    }
    else{
      setMovie(data.Search);
    }
    setIsLoading(false);
    setIsLoadingMore(false);
    console.log('append:', append, 'isLoadingMore:', isLoadingMore)
  }

  useEffect(() => {
    fetchMovie('hello')
  }, [])

  useEffect(() => {
    if(search){
        fetchMovie(search)
    }
}, [search])


  const loadMore = () => {
    page.current++;
    fetchMovie(currentSearch.current , true);
  }
  
    
  return (
    <div>
      <div className="header">
        <h1 className="heading">Explore Movies</h1>
        <h3 className="sub-heading">Discover your next favorite story. From blockbuster action to heartwarming indie dramas, everything you love is here.</h3>
      </div>
      <Filter fetchMovie={fetchMovie}></Filter>
      {isLoading && 
        <div className="spinner-container">
          <div className="spinner"></div>
        </div>}
      {!isLoading && !error && <Card movie={movie}></Card>}
      {error && <div className="spinner-container">{error}</div>}
      {isLoadingMore && 
        <div className="spinner-container">
          <div className="spinner"></div>
        </div>}
        <div className="spinner-container">
          <button onClick={loadMore} className="loadBtn">Load More</button>
        </div>
    </div>
  );
}

export default Home;