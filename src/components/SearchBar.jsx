

import {useState} from 'react'

export default function SearchBar({search}) {

    const [inputText , setInputText] = useState("");

    const handleSearch = (event) => {
      setInputText(event.target.value)
    }
    
    const searchMovie = () => {
      search(inputText)
    }
    
  return (
    <div className='search-container'>
      <input className='nav-search' value={inputText} onChange={handleSearch} type="text" />
      <button className='nav-btn' onClick={searchMovie}>Search</button>
    </div>
  )
}
