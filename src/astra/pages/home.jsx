import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import Trendingnow from "../trending";
import Reason from "../reason";
import FAQ from "../faq";
import Footer from "../footer";

function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    // ✅ If logged in → go to movies
    if (token) {
      navigate("/movies");
    }
  }, []);

  // ✅ Public landing page ONLY for logged-out users
  return (
    <div>
      <Trendingnow />
      <Reason />
      <FAQ />
      <Footer />
    </div>
  );
}

export default Home;
