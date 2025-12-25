import { NavLink } from "react-router-dom";

import Github from "../assets/icons/github-grey.png";
import Twitter from "../assets/icons/twitter-grey.png";
import Linkedin from "../assets/icons/linkedin-grey.png";

const Footer = () => {

  const handleClick = (e) => {
    e.preventDefault();
  };

  return (
    <footer className="bg-dark py-4">
      <div className="container-fluid">
        <div className="row gx-2">

          {/* COL 1 : Contact */}
          <div className="col-12 col-md-4 text-light mb-4 mb-md-0">
            <h5 className="mb-2">John Doe</h5>
            <p className="mb-0">40 rue Laure Diebold</p>
            <p className="mb-0">69009 Lyon, France</p>
            <p className="mb-0">10 20 30 40 50</p>
            <p className="mb-3">john.doe@gmail.com</p>

            <div className="d-flex">
              <a href="https://github.com/github-john-doe" target="_blank" rel="noopener noreferrer">
                <img src={Github} alt="GitHub" className="social-icon"/>
              </a>
              <a
                href="https://x.com/"
                onClick={handleClick}
                target="_blank"
                rel="noopener noreferrer"
                className="mx-2"
              >
                <img src={Twitter} alt="Twitter" className="social-icon"/>
              </a>
              <a
                href="https://www.linkedin.com/"
                onClick={handleClick}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={Linkedin} alt="LinkedIn" className="social-icon"/>
              </a>
            </div>
          </div>

          {/* COL 2 : Liens utiles */}
          <div className="col-12 col-md-4 text-light mb-4 mb-md-0">
            <h5 className="mb-2">Liens utiles</h5>
            <p className="mb-0">
              <NavLink to="/" className="text-light footer-link">Accueil</NavLink>
            </p>
            <p className="mb-0">
              <NavLink to="/services" className="text-light footer-link">Services</NavLink>
            </p>
            <p className="mb-0">
              <NavLink to="/portofolio" className="text-light footer-link">Portfolio</NavLink>
            </p>
            <p className="mb-0">
              <NavLink to="/contact" className="text-light footer-link">Me contacter</NavLink>
            </p>
            <p className="mb-0">
              <NavLink to="/mentionslegales" className="text-light footer-link">Mentions légales</NavLink>
            </p>
          </div>

          {/* COL 3 : Dernières réalisations */}
          <div className="col-12 col-md-4 text-light">
            <h5 className="mb-2">Mes dernières réalisations</h5>
            <p className="mb-0">
              <NavLink to="/portofolio" className="text-light footer-link">Fresh Food</NavLink>
            </p>
            <p className="mb-0">
              <NavLink to="/portofolio" className="text-light footer-link">Restaurant Akira</NavLink>
            </p>
            <p className="mb-0">
              <NavLink to="/portofolio" className="text-light footer-link">Espace bien-être</NavLink>
            </p>
            <p className="mb-0">
              <NavLink to="/portofolio" className="text-light footer-link">SEO</NavLink>
            </p>
            <p className="mb-0">
              <NavLink to="/portofolio" className="text-light footer-link">Création d'une API</NavLink>
            </p>
            <p className="mb-0">
              <NavLink to="/portofolio" className="text-light footer-link">Maquette d'un site</NavLink>
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;








