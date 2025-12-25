import { Helmet } from "react-helmet";
import CardScroll from "../components/CardScroll";
import Footer from "../components/Footer"; // Assure-toi d'importer ton footer

const Mentionslegales = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      {/*Utilisation de Helmet pour empêcher l'indexation de cette page*/}
      <Helmet>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <header className="mt-5 pt-5">
        <div className="container text-center mt-4 fw-semibold">
          <h1 className="fs-1 d-inline-block border-bottom border-primary border-4 pb-2">
            Mentions légales
          </h1>
        </div>
      </header>
      
      <main className="container mt-5 mb-5 flex-grow-1">
        <CardScroll />
      </main>

      <Footer />
    </div>
  );
};

export default Mentionslegales;
