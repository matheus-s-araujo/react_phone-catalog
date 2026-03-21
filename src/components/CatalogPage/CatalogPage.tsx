import './CatalogPage.scss';
import { NavLink } from 'react-router-dom';
// import { ProductCard } from '../ProductCard';
// import { useEffect, useState } from 'react';
// import { Accessory, Phone, Tablet } from '../../types';
// import { getListFromCategories } from '../../api/api';

// type Device = Phone | Accessory | Tablet;

export const CatalogPage = () => {
  // const { category } = useParams();
  // const [deviceList, setDeviceList] = useState<Device[]>([]);
  // const [pageCategory, setPageCategory] = useState<string>('');

  // useEffect(() => {
  //   if (category === 'phones') {
  //     const phonesList = getListFromCategories('phone');

  //     setDeviceList(phonesList);
  //     setPageCategory('Mobile Phones');
  //   } else if (category === 'tablets') {
  //     const tabletsList = getListFromCategories('tablet');

  //     setDeviceList(tabletsList);
  //     setPageCategory('Tablets');
  //   } else if (category === 'accessory') {
  //     const accessoriesList = getListFromCategories('accessory');

  //     setDeviceList(accessoriesList);
  //     setPageCategory('Accessories');
  //   }
  // }, [category]);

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
        <h1 className="catalog-section__name-title">pageCategory</h1>
        <span className="catalog-section__name-text">95 models</span>
      </div>
      <div className="catalog-section__filters">
        <div className="catalog-section__filters-select">
          <span className="catalog-section__filters-select-text">Sort by</span>
          <select className="catalog-section__filters-select-box">
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="newest">Price (lowest to highiest)</option>
            <option value="newest">Price (highiest to lowest)</option>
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
        {/* {deviceList.map(device => (
          <ProductCard device={device} key={device.id} />
        ))} */}
      </div>

      <div className="catalog-section__pages">
        <button className="catalog-section__pages-button">
          <img
            src="/img/icons/Chevron (Arrow Left).svg"
            alt="Ícone do botão para voltar uma página"
          />
        </button>
        <div className="catalog-section__pages-numbers">
          <NavLink
            to="/catalog/:category/1"
            className="catalog-section__pages-numbers__link"
          >
            1
          </NavLink>
          <NavLink
            to="/catalog/:category/2"
            className="catalog-section__pages-numbers__link"
          >
            2
          </NavLink>
          <NavLink
            to="/catalog/:category/3"
            className="catalog-section__pages-numbers__link"
          >
            3
          </NavLink>
        </div>
        <button className="catalog-section__pages-button">
          <img
            src="/img/icons/Chevron (Arrow Right).svg"
            alt="Ícone do botão para avançar uma página"
          />
        </button>
      </div>
    </section>
  );
};
