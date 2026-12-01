import Image from "next/image";
import type { StoreProduct } from "../lib/products";
import { formatPrice } from "../lib/products";

type Props = {
  product: StoreProduct;
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
};

export default function CartItemRow({ product, quantity, onQuantityChange, onRemove }: Props) {
  return (
    <article className="cart-line">
      <div className="cart-line-art">
        <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 620px) 96px, 150px" />
      </div>
      <div className="cart-line-info">
        <span className="eyebrow">{product.category}</span>
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <div className="cart-controls">
          <label>Quantity
            <select aria-label={`Quantity for ${product.name}`} value={quantity} onChange={(event) => onQuantityChange(Number(event.target.value))}>
              {[1,2,3,4,5,6,7,8,9,10].map((number) => <option key={number} value={number}>{number}</option>)}
            </select>
          </label>
          <button className="remove-link" type="button" onClick={onRemove} aria-label={`Remove ${product.name} from your bag`}>Remove</button>
        </div>
      </div>
      <strong className="cart-line-price">{formatPrice(product.priceKobo * quantity)}</strong>
    </article>
  );
}
