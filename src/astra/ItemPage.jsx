// src/pages/ItemPage.jsx
// import React from "react";
// import { useParams } from "react-router-dom";

// Import all images statically
// import favourites1 from "../assets/favourites1.jpg";
// import favourites2 from "../assets/favourites2.jpg";
// import _90s1 from "../assets/90s1.jpg";
// import _90s2 from "../assets/90s2.jpg";
// import movies1 from "../assets/movies1.jpg";
// import movies2 from "../assets/movies2.jpg";
// import horror1 from "../assets/horror1.jpg";
// import horror2 from "../assets/horror2.jpg";
// import adventures1 from "../assets/adventures1.jpg";
// import adventures2 from "../assets/adventures2.jpg";
// import comedy1 from "../assets/comedy1.jpg";
// import comedy2 from "../assets/comedy2.jpg";
// import vijay1 from "../assets/vijay1.jpg";
// import vijay2 from "../assets/vijay2.jpg";
// import anime1 from "../assets/anime1.jpg";
// import anime2 from "../assets/anime2.jpg";
// import kids1 from "../assets/kids1.jpg";
// import kids2 from "../assets/kids2.jpg";

 // Map items to related images
// const itemImages = {
//   favourites: [favourites1, favourites2],
//   "90's": [_90s1, _90s2],
//   movies: [movies1, movies2],
//   horror: [horror1, horror2],
//   adventures: [adventures1, adventures2],
//   comedy: [comedy1, comedy2],
//   vijay: [vijay1, vijay2],
//   anime: [anime1, anime2],
//   kids: [kids1, kids2],
// };

// function ItemPage() {
//   const { itemName } = useParams();
//   const images = itemImages[itemName] || [];

//   return (
//     <div style={{ paddingTop: "80px" }} className="images-grid">
//       {images.map((img, index) => (
//         <img key={index} src={img} alt={`${itemName}-${index}`} />
//       ))}
//     </div>
//   );
// }

// export default ItemPage;
