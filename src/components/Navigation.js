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

            <li className="nav-item">
              <NavLink
                to="/"
                className="nav-link text-light mx-lg-3"
                style={({ isActive }) => ({
                  fontWeight: isActive ? "bold" : "normal",
                  borderBottom: isActive ? "2px solid #fff" : "none",
                })}
              >
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/services"
                className="nav-link text-light mx-lg-3"
                style={({ isActive }) => ({
                  fontWeight: isActive ? "bold" : "normal",
                  borderBottom: isActive ? "2px solid #fff" : "none",
                })}
              >
                Services
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/portofolio"
                className="nav-link text-light mx-lg-3"
                style={({ isActive }) => ({
                  fontWeight: isActive ? "bold" : "normal",
                  borderBottom: isActive ? "2px solid #fff" : "none",
                })}
              >
                Portfolio
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/contact"
                className="nav-link text-light mx-lg-3"
                style={({ isActive }) => ({
                  fontWeight: isActive ? "bold" : "normal",
                  borderBottom: isActive ? "2px solid #fff" : "none",
                })}
              >
                Contact
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/mentionslegales"
                className="nav-link text-light mx-lg-3"
                style={({ isActive }) => ({
                  fontWeight: isActive ? "bold" : "normal",
                  borderBottom: isActive ? "2px solid #fff" : "none",
                })}
              >
                Mentions légales
              </NavLink>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
