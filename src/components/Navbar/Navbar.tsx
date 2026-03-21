import { Link, NavLink } from 'react-router-dom';
import './Navbar.scss';

export const Navbar = () => {
  // const category = useParams();

  return (
    <nav className="navbar">
      <div className="navbar-navigation">
        <Link className="navbar-navigation__logo" to="/">
          <img
            className="navbar-navigation__logo-image"
            src="../public/img/Logo.png"
            alt="Logo da loja"
          />
        </Link>
        <div className="navbar-navigation__pages">
          <NavLink className="navbar-navigation__pages-option" to="/">
            Home
          </NavLink>
          <NavLink
            className="navbar-navigation__pages-option"
            to="/catalog/phones/:page"
          >
            Phones
          </NavLink>
          <NavLink
            className="navbar-navigation__pages-option"
            to="/catalog/tablets/:page"
          >
            Tablets
          </NavLink>
          <NavLink
            className="navbar-navigation__pages-option"
            to="/catalog/acessories/:page"
          >
            Acessories
          </NavLink>
        </div>
      </div>
      <div className="navbar-shopping">
        <div className="navbar-shopping__option">
          <Link className="navbar-shopping__link" to="/favorites">
            <img
              className="navbar-shopping__option-image"
              src="/img/icons/Favourites (Heart Like).svg"
              alt="Ícone da página de Favoritos"
            />
          </Link>
        </div>
        <div className="navbar-shopping__option">
          <Link className="navbar-shopping__link" to="/cart">
            <img
              className="navbar-shopping__option-image"
              src="/img/icons/Shopping bag (Cart).svg"
              alt="Ícone da página do carrinho de compra"
            />
          </Link>
        </div>
      </div>
    </nav>
  );
};
