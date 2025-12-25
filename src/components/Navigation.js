import { NavLink } from "react-router-dom";

const Navigation = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-2 fixed-top">
      <div className="container-fluid">

        <NavLink to="/" className="navbar-brand text-uppercase">
          John Doe
        </NavLink>

        {/* Bouton mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarToggler"
          aria-controls="navbarToggler"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="navbarToggler">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 text-uppercase">
            {[
              { to: "/", label: "Home" },
              { to: "/services", label: "Services" },
              { to: "/portofolio", label: "Portfolio" },
              { to: "/contact", label: "Contact" },
              { to: "/mentionslegales", label: "Mentions légales" },
            ].map((link) => (
              <li className="nav-item" key={link.to}>
                <NavLink
                  to={link.to}
                  className="nav-link text-light mx-lg-3"
                  style={({ isActive }) => ({
                    fontWeight: isActive ? "bold" : "normal",
                    textDecoration: isActive ? "underline" : "none",
                    textDecorationThickness: isActive ? "3px" : "auto", // épaisseur du underline
                    fontSize: isActive ? "1.1rem" : "1rem",
                  })}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

