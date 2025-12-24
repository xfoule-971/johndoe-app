import { NavLink } from "react-router-dom";
import { FaGithub, FaXTwitter, FaLinkedin } from "react-icons/fa6";

const Footer = () => {
  const handleClick = (e) => {
    e.preventDefault();
  };

  return (
    <footer className="container-fluid bg-dark py-3 mt-5">
      <div className="row text-start">

        {/* COL 1 – Coordonnées */}
        <div className="col-12 col-md-4 text-light mb-2">
          <h5 className="text-uppercase mb-2">John Doe</h5>
          <p className="mb-0">40 rue Laure Diebold</p>
          <p className="mb-0">69009 Lyon, France</p>
          <p className="mb-0">10 20 30 40 50</p>
          <p className="mb-1">john.doe@gmail.com</p>

          {/* Icônes */}
          <div className="d-flex justify-content-start gap-4 mt-2">
            <a
              href="https://github.com/github-john-doe"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white fs-4"
            >
              <FaGithub />
            </a>
            <a
              href="#"
              onClick={handleClick}
              className="text-white fs-4 opacity-75"
            >
              <FaXTwitter />
            </a>
            <a
              href="#"
              onClick={handleClick}
              className="text-white fs-4 opacity-75"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* COL 2 – Liens utiles */}
        <div className="col-12 col-md-4 text-light mb-2 d-flex flex-column">
          <h5 className="text-uppercase mb-2">Liens utiles</h5>
          <NavLink to="/" className="text-white text-decoration-none link-inline mb-1">Accueil</NavLink>
          <NavLink to="/services" className="text-white text-decoration-none link-inline mb-1">Services</NavLink>
          <NavLink to="/portfolio" className="text-white text-decoration-none link-inline mb-1">Portfolio</NavLink>
          <NavLink to="/contact" className="text-white text-decoration-none link-inline mb-1">Me contacter</NavLink>
          <NavLink to="/mentionslegales" className="text-white text-decoration-none link-inline">Mentions légales</NavLink>
        </div>

        {/* COL 3 – Réalisations */}
        <div className="col-12 col-md-4 text-light mb-2 d-flex flex-column">
          <h5 className="text-uppercase mb-2">Mes dernières réalisations</h5>
          <NavLink to="/portfolio" className="text-white text-decoration-none link-inline mb-1">Fresh Food</NavLink>
          <NavLink to="/portfolio" className="text-white text-decoration-none link-inline mb-1">Restaurant Akira</NavLink>
          <NavLink to="/portfolio" className="text-white text-decoration-none link-inline mb-1">Espace bien-être</NavLink>
          <NavLink to="/portfolio" className="text-white text-decoration-none link-inline mb-1">SEO</NavLink>
          <NavLink to="/portfolio" className="text-white text-decoration-none link-inline mb-1">Création d'une API</NavLink>
          <NavLink to="/portfolio" className="text-white text-decoration-none link-inline">Maquette d'un site</NavLink>
        </div>

        {/* Bas de footer */}
        <div className="col-12 text-light text-start mt-3 small">
          © {new Date().getFullYear()} John Doe – Tous droits réservés
        </div>

      </div>
    </footer>
  );
};

export default Footer;





