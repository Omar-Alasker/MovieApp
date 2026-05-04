import { useState } from "react"
import SearchBar from "./SearchBar"
import { RxHamburgerMenu } from "react-icons/rx"
import { IoClose } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";




export default function NavBar() {

  const [isOpen , setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (query) => {
    navigate(`/?search=${query}`)
  }

  const handleClick = () => {
    setIsOpen(!isOpen)
  }

  return (
    <div className="nav-container">
      <div className="nav-links">
        <img src="" alt="" />
        <Link to={`/`}>
          <a className="link nav-link">Browse</a>
        </Link>
        <a className="link nav-link">Movies</a>
        <a className="link nav-link">TV Shows</a>
        <a className="link nav-link">My List</a>
      </div>

      <RxHamburgerMenu onClick={handleClick} className="menu-nav" />
      {isOpen && 
        <div className="menu-links">
          <IoClose className="menu-nav" onClick={handleClick}/>
          <a className="link nav-link">Browse</a>
          <a className="link nav-link">Movies</a>
          <a className="link nav-link">TV Shows</a>
          <a className="link nav-link">My List</a>
        </div>
      }
      
      
        <SearchBar search={handleSearch}></SearchBar>
      </div>
  )
}
