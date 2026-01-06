import { useParams } from "react-router-dom";
import "./searchres.css";

function SearchResults() {
  const { query } = useParams();
  const cleanQuery = decodeURIComponent(query).toLowerCase();

  const imageDB = {
    movies: [
      "https://picsum.photos/id/1011/300/200",
      "https://picsum.photos/id/1015/300/200",
    ],
    horror: [
      "https://picsum.photos/id/1020/300/200",
      "https://picsum.photos/id/1025/300/200",
    ],
    comedy: [
      "https://picsum.photos/id/1031/300/200",
      "https://picsum.photos/id/1033/300/200",
    ],
    anime: [
      "https://picsum.photos/id/1040/300/200",
      "https://picsum.photos/id/1045/300/200",
    ],
    vijay: [
      "https://picsum.photos/id/1050/300/200",
      "https://picsum.photos/id/1055/300/200",
    ],
    kids: [
      "https://picsum.photos/id/1060/300/200",
      "https://picsum.photos/id/1065/300/200",
    ],
    favourites: [
      "https://picsum.photos/id/1070/300/200",
      "https://picsum.photos/id/1071/300/200",
    ],
    "90's": [
      "https://picsum.photos/id/1080/300/200",
      "https://picsum.photos/id/1081/300/200",
    ],
    adventures: [
      "https://picsum.photos/id/1090/300/200",
      "https://picsum.photos/id/1091/300/200",
    ]
  };

  const images = imageDB[cleanQuery] || [];

  return (
    <div className="search-page-container">
      <h2 id="sear">Results for: <span>{cleanQuery}</span></h2>

      {images.length === 0 ? (
        <p>No images found.</p>
      ) : (
        <div className="image-grid">
          {images.map((img, index) => (
            <div className="image-card" key={index}>
              <img src={img} alt={cleanQuery} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchResults;
