/* eslint-disable max-len */
import './CatalogPage.scss';

// type CatalogPageProps = {
//   phonesList: ;
// };

export const CatalogPage = () => {
  return (
    <section className="catalog-section">
      <div className="catalog-section__icons">
        <img
          className="catalog-section__icons-home"
          src="/img/icons/Home.svg"
          alt="Ícone da página Home"
        />
        <img
          className="catalog-section__icons-arrow"
          src="/img/icons/Chevron (Arrow Right).svg"
          alt="Ícone de uma seta para direita"
        />
        <span className="catalog-section__icons-text">Phones</span>
      </div>
      <div className="catalog-section__name">
        <h1 className="catalog-section__name-title">Mobile phones</h1>
        <span className="catalog-section__name-text">95 models</span>
      </div>
      <div className="catalog-section__filters">
        <div className="catalog-section__filters-select">
          <span className="catalog-section__filters-select-text">Sort by</span>
          <select className="catalog-section__filters-select-box">
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="newest">teste</option>
            <option value="newest">teste</option>
          </select>
        </div>
        <div className="catalog-section__filters-select">
          <span className="catalog-section__filters-select-text">
            Items on page
          </span>
          <select className="catalog-section__filters-select-box">
            <option value="16">16</option>
          </select>
        </div>
      </div>

      <div className="catalog-section__showcase">
        <div className="catalog-section__showcase-product">
          <div className="catalog-section__showcase-product__image">
            <img
              src="/img/phones/apple-iphone-xs/spacegray/00.webp"
              alt="Imagem do Iphone XS Spacegray"
            />
          </div>
          <p className="catalog-section__showcase-product__name">
            Apple iPhone Xs 64GB Silver (iMT9G2FS/A)
          </p>
          <div className="catalog-section__showcase-product__prices">
            <span className="catalog-section__showcase-product__prices-new">
              $799
            </span>
            <span className="catalog-section__showcase-product__prices-old">
              $899
            </span>
          </div>
          <div className="catalog-section__showcase-product__infos">
            <div className="catalog-section__showcase-product__infos-text">
              <span>Screen</span>
              <span>5.8” OLED</span>
            </div>
            <div className="catalog-section__showcase-product__infos-text">
              <span>Capacity</span>
              <span>64 GB</span>
            </div>
            <div className="catalog-section__showcase-product__infos-text">
              <span>RAM</span>
              <span>4 GB</span>
            </div>
          </div>
          <div className="catalog-section__showcase-product__buttons">
            <button className="catalog-section__showcase-product__buttons-cart">
              Add to cart
            </button>
            {/* <button className="catalog-section__catalogue-showcase-product__buttons-cart__pressed">
              Added
            </button> */}
            <button className="catalog-section__showcase-product__buttons-favorite">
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
        <div className="catalog-section__showcase-product">
          <div className="catalog-section__showcase-product__image">
            <img
              src="/img/phones/apple-iphone-xs/spacegray/00.webp"
              alt="Imagem do Iphone XS Spacegray"
            />
          </div>
          <p className="catalog-section__showcase-product__name">
            Apple iPhone Xs 64GB Silver (iMT9G2FS/A)
          </p>
          <div className="catalog-section__showcase-product__prices">
            <span className="catalog-section__showcase-product__prices-new">
              $799
            </span>
            <span className="catalog-section__showcase-product__prices-old">
              $899
            </span>
          </div>
          <div className="catalog-section__showcase-product__infos">
            <div className="catalog-section__showcase-product__infos-text">
              <span>Screen</span>
              <span>5.8” OLED</span>
            </div>
            <div className="catalog-section__showcase-product__infos-text">
              <span>Capacity</span>
              <span>64 GB</span>
            </div>
            <div className="catalog-section__showcase-product__infos-text">
              <span>RAM</span>
              <span>4 GB</span>
            </div>
          </div>
          <div className="catalog-section__showcase-product__buttons">
            <button className="catalog-section__showcase-product__buttons-cart">
              Add to cart
            </button>
            {/* <button className="catalog-section__catalogue-showcase-product__buttons-cart__pressed">
              Added
            </button> */}
            <button className="catalog-section__showcase-product__buttons-favorite">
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
        <div className="catalog-section__showcase-product">
          <div className="catalog-section__showcase-product__image">
            <img
              src="/img/phones/apple-iphone-xs/spacegray/00.webp"
              alt="Imagem do Iphone XS Spacegray"
            />
          </div>
          <p className="catalog-section__showcase-product__name">
            Apple iPhone Xs 64GB Silver (iMT9G2FS/A)
          </p>
          <div className="catalog-section__showcase-product__prices">
            <span className="catalog-section__showcase-product__prices-new">
              $799
            </span>
            <span className="catalog-section__showcase-product__prices-old">
              $899
            </span>
          </div>
          <div className="catalog-section__showcase-product__infos">
            <div className="catalog-section__showcase-product__infos-text">
              <span>Screen</span>
              <span>5.8” OLED</span>
            </div>
            <div className="catalog-section__showcase-product__infos-text">
              <span>Capacity</span>
              <span>64 GB</span>
            </div>
            <div className="catalog-section__showcase-product__infos-text">
              <span>RAM</span>
              <span>4 GB</span>
            </div>
          </div>
          <div className="catalog-section__showcase-product__buttons">
            <button className="catalog-section__showcase-product__buttons-cart">
              Add to cart
            </button>
            {/* <button className="catalog-section__catalogue-showcase-product__buttons-cart__pressed">
              Added
            </button> */}
            <button className="catalog-section__showcase-product__buttons-favorite">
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
        <div className="catalog-section__showcase-product">
          <div className="catalog-section__showcase-product__image">
            <img
              src="/img/phones/apple-iphone-xs/spacegray/00.webp"
              alt="Imagem do Iphone XS Spacegray"
            />
          </div>
          <p className="catalog-section__showcase-product__name">
            Apple iPhone Xs 64GB Silver (iMT9G2FS/A)
          </p>
          <div className="catalog-section__showcase-product__prices">
            <span className="catalog-section__showcase-product__prices-new">
              $799
            </span>
            <span className="catalog-section__showcase-product__prices-old">
              $899
            </span>
          </div>
          <div className="catalog-section__showcase-product__infos">
            <div className="catalog-section__showcase-product__infos-text">
              <span>Screen</span>
              <span>5.8” OLED</span>
            </div>
            <div className="catalog-section__showcase-product__infos-text">
              <span>Capacity</span>
              <span>64 GB</span>
            </div>
            <div className="catalog-section__showcase-product__infos-text">
              <span>RAM</span>
              <span>4 GB</span>
            </div>
          </div>
          <div className="catalog-section__showcase-product__buttons">
            <button className="catalog-section__showcase-product__buttons-cart">
              Add to cart
            </button>
            {/* <button className="catalog-section__catalogue-showcase-product__buttons-cart__pressed">
              Added
            </button> */}
            <button className="catalog-section__showcase-product__buttons-favorite">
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
        <div className="catalog-section__showcase-product">
          <div className="catalog-section__showcase-product__image">
            <img
              src="/img/phones/apple-iphone-xs/spacegray/00.webp"
              alt="Imagem do Iphone XS Spacegray"
            />
          </div>
          <p className="catalog-section__showcase-product__name">
            Apple iPhone Xs 64GB Silver (iMT9G2FS/A)
          </p>
          <div className="catalog-section__showcase-product__prices">
            <span className="catalog-section__showcase-product__prices-new">
              $799
            </span>
            <span className="catalog-section__showcase-product__prices-old">
              $899
            </span>
          </div>
          <div className="catalog-section__showcase-product__infos">
            <div className="catalog-section__showcase-product__infos-text">
              <span>Screen</span>
              <span>5.8” OLED</span>
            </div>
            <div className="catalog-section__showcase-product__infos-text">
              <span>Capacity</span>
              <span>64 GB</span>
            </div>
            <div className="catalog-section__showcase-product__infos-text">
              <span>RAM</span>
              <span>4 GB</span>
            </div>
          </div>
          <div className="catalog-section__showcase-product__buttons">
            <button className="catalog-section__showcase-product__buttons-cart">
              Add to cart
            </button>
            {/* <button className="catalog-section__catalogue-showcase-product__buttons-cart__pressed">
              Added
            </button> */}
            <button className="catalog-section__showcase-product__buttons-favorite">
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
