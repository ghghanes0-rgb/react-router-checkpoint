import { useParams, useNavigate } from "react-router-dom";

export default function MovieDetails({ movies }) {
    const { id } = useParams();
    const navigate = useNavigate();

    const movie = movies.find((m) => m.id === Number(id));

    if (!movie) {
        return <h2>Film introuvable ❌</h2>;
    }

    return (
        <div className="details">
            {/* BOUTON GO BACK */}
            <button className="go-back" onClick={() => navigate(-1)}>
                ⬅ Go Back
            </button>

            {/* INFO DU FILM */}
            <h2>{movie.title}</h2>
            <p>{movie.description}</p>

            <iframe
                width="100%"
                max-width="720px"
                height="400"
                src={movie.trailerURL}
                title="Trailer"
                frameBorder="0"
                allowFullScreen
            ></iframe>
        </div>
    );
}
