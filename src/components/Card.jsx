import { Link } from "react-router-dom";

export default function Card({ movie }) {
  if (movie.length !== 0) {
    return (
      <div className="container">
        {movie.map((element) => {
          console.log(`done`);
          return (
            <Link to={`/movie/${element.imdbID}`} key={element.imdbID}>
              <div className="card">
                <img
                  className="card-image"
                  src={element.Poster}
                  alt="movie-image"
                />
                <h2 className="card-name">{element.Title}</h2>
                <h3 className="card-year">{element.Year}</h3>
              </div>
            </Link>
          );
        })}
      </div>
    );
  }
}
