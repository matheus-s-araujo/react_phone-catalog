import { Link } from 'react-router-dom';
import './Footer.scss';

export const Footer = () => {
  return (
    <footer className="footer">
      <Link className="footer__logo" to="/">
        <img src="../public/img/Logo.png" alt="Logo da loja" />
      </Link>
      <div className="footer__navigation">
        <Link className="footer__navigation-option" to="/">
          Github
        </Link>
        <Link className="footer__navigation-option" to="/phones">
          Contacts
        </Link>
        <Link className="footer__navigation-option" to="/tablets">
          Rights
        </Link>
      </div>
      <div className="footer__back-to-top">
        <span className="footer__back-to-top__text">Back to top</span>
        <button className="footer__back-to-top__button">
          <img
            src="/img/icons/Chevron (Arrow Up).svg"
            alt="Ícone do botão de voltar para o começo"
          />
        </button>
      </div>
    </footer>
  );
};
