import { Link } from "react-router-dom";
import "./styles.css";
import logo from "../../assets/ss.svg";
export const Navbar = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg  sticky-top navbar-dark bg-dark">
        <div className="container-fluid">
        <Link to={'/'}>
          <div className="navbar-brand text-light">
            <img src={logo} alt="Logo" className="logo-in-nav" style={{ width: '30px', height: '30px' }} />
            Aerolinea
          </div>
        </Link>
          <button
            className="navbar-toggler bg-dark"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavDropdown"
            aria-controls="navbarNavDropdown"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNavDropdown">
            <ul className="navbar-nav">
              <li className="nav-item dropdown mx-3">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Aeropuertos y Empleados
                </a>
                <ul className="dropdown-menu ">
                  <li>
                    <Link to={"/aeropuertos"} className="dropdown-item">
                        Consultar Aeropuertos
                    </Link>
                  </li>
                  <li>
                    <Link to={"/aeropuertos/nuevoAeropuerto"} className="dropdown-item">
                        Registrar Aeropuerto
                    </Link>
                  </li>
                  <li>
                    <Link to={"/empleados"} className="dropdown-item">
                        Consultar Empleados
                    </Link>
                  </li>
                  <li>
                    <Link to={"/empleados/nuevoEmpleado"} className="dropdown-item">
                        Registrar Empleado
                    </Link>
                  </li>
                </ul>
              </li>
              <li className="nav-item dropdown mx-3">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Pilotos Y Matriculas
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <Link to={'/pilotos/consultar'} className="dropdown-item">
                    Consultar Pilotos
                    </Link>
                  </li>
                  <li>
                  <Link to={'/pilotos/registrar'} className="dropdown-item">
                    Registrar Pilotos
                    </Link>
                  </li>
                  <li>
                  <Link to={'/matriculas/consultar'} className="dropdown-item">
                    Consultar Matriculas
                    </Link>
                  </li>
                  <li>
                  <Link to={'/matriculas/registrar'} className="dropdown-item">
                    Registrar matriculas
                    </Link>
                  </li>
                </ul>
              </li>
              <li className="nav-item dropdown mx-3">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Destinos Y Tarifas
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <Link to={'/tarifas/consultar'} className="dropdown-item">
                    Consultar Tarifas
                    </Link>
                  </li>
                  <li>
                  <Link to={'/tarifas/registrar'} className="dropdown-item">
                    Registrar Tarifas
                    </Link>
                  </li>
                  <li>
                  <Link to={'/destinos/consultar'} className="dropdown-item">
                    Consultar Destinos
                    </Link>
                  </li>
                  <li>
                  <Link to={'/destinos/registrar'} className="dropdown-item">
                    Registrar Destinos
                    </Link>
                  </li>
                </ul>
              </li>
              <li className="nav-item dropdown mx-3">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Aviones y Modelos
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <Link to={"/aviones"} className="dropdown-item">
                        Consultar Aviones
                    </Link>
                  </li>
                  <li>
                    <Link to={"/aviones/nuevoAvion"} className="dropdown-item">
                        Registrar Avión
                    </Link>
                  </li>
                  <li>
                    <Link to={"/modelos"} className="dropdown-item">
                      Consultar Modelos de Avión
                    </Link>
                  </li>
                  <li>
                    <Link to={"/modelos/nuevoModelo"} className="dropdown-item">
                      Registrar Modelo de Avión
                    </Link>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};
