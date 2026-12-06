import Image from "next/image";
import type { PricedLine } from "../lib/pricing";
import { formatPrice } from "../lib/products";

type Props = { line: PricedLine; onQuantityChange: (quantity: number) => void; onRemove: () => void };

export default function CartItemRow({ line, onQuantityChange, onRemove }: Props) {
  const { product, quantity } = line;
  const optionText = Object.entries(line.options).map(([key, value]) => `${key}: ${value}`).join(" · ");
  return (
    <article className="cart-line">
      <div className="cart-line-art">
        <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 620px) 96px, 150px" />
      </div>
      <div className="cart-line-info">
        <span className="eyebrow">{product.category}</span>
        <h2>{product.name}</h2>
        {optionText && <p>{optionText}</p>}
        <div className="cart-controls">
          <label>Quantity
            <select aria-label={`Quantity for ${product.name}`} value={quantity} onChange={(event) => onQuantityChange(Number(event.target.value))}>
              {Array.from({ length: Math.max(10, quantity) }, (_, index) => index + 1).map((number) => <option key={number} value={number}>{number}</option>)}
            </select>
          </label>
          <button className="remove-link" type="button" onClick={onRemove} aria-label={`Remove ${product.name} from your bag`}>Remove</button>
        </div>
        {line.freeUnits > 0 && <p className="free-note">{line.freeUnits} free with this order</p>}
      </div>
      <strong className="cart-line-price">{formatPrice(line.totalKobo)}</strong>
    </article>
  );
}
