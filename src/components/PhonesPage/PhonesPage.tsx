/* eslint-disable max-len */
import './PhonesPage.scss';

// type PhonesPageProps = {
//   phonesList: ;
// };

export const PhonesPage = () => {
  return (
    <section className="phones-section">
      <div className="phones-section__icons">
        <img
          className="phones-section__icons-home"
          src="/img/icons/Home.svg"
          alt="Ícone da página Home"
        />
        <img
          className="phones-section__icons-arrow"
          src="/img/icons/Chevron (Arrow Right).svg"
          alt="Ícone de uma seta para direita"
        />
        <span className="phones-section__icons-text">Phones</span>
      </div>
      <div className="phones-section__name">
        <h1 className="phones-section__name-title">Mobile phones</h1>
        <span className="phones-section__name-text">95 models</span>
      </div>
      <div className="phones-section__filters">
        <div className="phones-section__filters-select">
          <span className="phones-section__filters-select-text">Sort by</span>
          <select className="phones-section__filters-select-box">
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="newest">teste</option>
            <option value="newest">teste</option>
          </select>
        </div>
        <div className="phones-section__filters-select">
          <span className="phones-section__filters-select-text">
            Items on page
          </span>
          <select className="phones-section__filters-select-box">
            <option value="16">16</option>
          </select>
        </div>
      </div>
      <div className="phones-section__catalogue">
        <div className="phones-section__catalogue-product">
          <div className="phones-section__catalogue-product__image">
            <img
              src="/img/phones/apple-iphone-xs/spacegray/00.webp"
              alt="Imagem do Iphone XS Spacegray"
            />
          </div>
          <p className="phones-section__catalogue-product__name">
            Apple iPhone Xs 64GB Silver (iMT9G2FS/A)
          </p>
          <div className="phones-section__catalogue-product__prices">
            <span className="phones-section__catalogue-product__prices-new">
              $799
            </span>
            <span className="phones-section__catalogue-product__prices-old">
              $899
            </span>
          </div>
          <div className="phones-section__catalogue-product__infos">
            <div className="phones-section__catalogue-product__infos-text">
              <span>Screen</span>
              <span>5.8” OLED</span>
            </div>
            <div className="phones-section__catalogue-product__infos-text">
              <span>Capacity</span>
              <span>64 GB</span>
            </div>
            <div className="phones-section__catalogue-product__infos-text">
              <span>RAM</span>
              <span>4 GB</span>
            </div>
          </div>
          <div className="phones-section__catalogue-product__buttons">
            <button className="phones-section__catalogue-product__buttons-cart">
              Add to cart
            </button>
            {/* <button className="phones-section__catalogue-product__buttons-cart-pressed">
              Added
            </button> */}
            <button className="phones-section__catalogue-product__buttons-favorite">
              <img
                src="/img/icons/Favourites (Heart Like).svg"
                alt="Ícone de favoritar item"
              />
              {/* <img
                src="/img/icons/Favourites Filled (Heart Like).svg"
                alt="Ícone de favoritar item preenchido"
              /> */}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
