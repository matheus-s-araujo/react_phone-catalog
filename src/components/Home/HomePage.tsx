import './HomePage.scss';

export const HomePage = () => {
  return (
    <section className="home-section">
      <h1 className="home-section__title">Welcome to Nice Gadgets store!</h1>
      <div className="home-section__carousel">
        <button className="home-section__carousel-button">
          <img
            className="home-section__carousel-button__icon"
            src="/img/icons/Chevron (Arrow Left).svg"
            alt="Ícone botão esquerdo do carrossel"
          />
        </button>
        <img
          className="home-section__carousel-banner"
          src="/img/banner-phones.png"
          alt="Imagem do banner com alguns celulares"
        />
        <button className="home-section__carousel-button">
          <img
            className="home-section__carousel-button__icon"
            src="/img/icons/Chevron (Arrow Right).svg"
            alt="Ícone botão direito do carrossel"
          />
        </button>
      </div>
    </section>
  );
};
