

import {useState} from 'react';

export default function Filter({fetchMovie}) {

  const [activeBtn , setActiveBtn] = useState('hello');
  

  return (
    <div className='filter-container'>
      <button onClick={() => {fetchMovie('hello')
                              setActiveBtn('hello')}} 
              className={`filter-btn ${activeBtn === 'hello' ? 'active-filter-btn' : ''}`}>
                              All Genres
      </button>
      <button onClick={() => {fetchMovie('action')
                              setActiveBtn('action')}} 
              className={`filter-btn ${activeBtn === 'action' ? 'active-filter-btn' : ''}`}>
                              Action
      </button>
      <button onClick={() => {fetchMovie('comedy')
                              setActiveBtn('comedy')}} 
              className={`filter-btn ${activeBtn === 'comedy' ? 'active-filter-btn' : ''}`}>
                              Comedy
      </button>
      <button onClick={() => {fetchMovie('horror')
                              setActiveBtn('horror')}} 
              className={`filter-btn ${activeBtn === 'horror' ? 'active-filter-btn' : ''}`}>
                              Horror
      </button>
      <button onClick={() => {fetchMovie('documentary')
                              setActiveBtn('documentary')}} 
              className={`filter-btn ${activeBtn === 'documentary' ? 'active-filter-btn' : ''}`}>
                              Documentary
      </button>
      <button onClick={() => {fetchMovie('fun')
                              setActiveBtn('fun')}} 
              className={`filter-btn ${activeBtn === 'fun' ? 'active-filter-btn' : ''}`}>
                              Romance
      </button>
      <button onClick={() => {fetchMovie('science')
                              setActiveBtn('science')}} 
              className={`filter-btn ${activeBtn === 'science' ? 'active-filter-btn' : ''}`}>
                              Sci-Fi
      </button>
    </div>
  )
}
