import './ProductCard.scss';
import classNames from 'classnames';
import { Accessory, Phone, Tablet } from '../../types';

type Device = Phone | Accessory | Tablet;

type ProductCardProps = {
  device: Device;
};

export const ProductCard = ({ device }: ProductCardProps) => {
  return (
    <div className="product-card">
      <div className="product-card__image">
        <img src={device.images[0]} alt={`Imagem do ${device.name}`} />
      </div>
      <p className="product-card__name">{device.name}</p>
      <div className="product-card__prices">
        <span className="product-card__prices-new">{device.priceRegular}</span>
        <span className="product-card__prices-old">{device.priceDiscount}</span>
      </div>
      <div className="product-card__infos">
        <div className="product-card__infos-text">
          <span>Screen</span>
          <span>{device.screen}</span>
        </div>
        <div className="product-card__infos-text">
          <span>Capacity</span>
          <span>{device.capacity}</span>
        </div>
        <div className="product-card__infos-text">
          <span>RAM</span>
          <span>{device.ram}</span>
        </div>
      </div>
      <div className="product-card__buttons">
        <button
          className={classNames('product-card__buttons-cart', {
            'product-card__buttons-cart--pressed': false, //tem que colocar uma função aqui
          })}
        >
          {false ? 'Added to cart' : 'Add to cart'}
        </button>
        <button className="product-card__buttons-favorite">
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
  );
};
