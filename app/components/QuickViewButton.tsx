"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { useCallback, useState } from "react";
import { createPortal } from "react-dom";
import type { StoreProduct } from "../lib/products";
import { formatPrice } from "../lib/products";
import AddToBagButton from "./AddToBagButton";
import { useDialog } from "./useDialog";

export default function QuickViewButton({ product }: { product: StoreProduct }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const ref = useDialog(open, close);

  return (
    <>
      <button type="button" className="quick-view-trigger" onClick={() => setOpen(true)} aria-haspopup="dialog">Quick view</button>
      {open && createPortal(
        <div className="modal-root">
          <button type="button" className="drawer-backdrop" aria-label="Close quick view" tabIndex={-1} onClick={close} />
          <div ref={ref} className="modal" role="dialog" aria-modal="true" aria-labelledby={`qv-${product.id}`} tabIndex={-1} data-tone={product.tone ?? "sky"}>
            <button type="button" className="modal-close icon-button" aria-label="Close quick view" onClick={close}><X size={22} aria-hidden="true" /></button>
            <div className="modal-image">
              <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 700px) 90vw, 420px" />
            </div>
            <div className="modal-copy">
              <span className="product-category">{product.category}</span>
              <h2 id={`qv-${product.id}`}>{product.name}</h2>
              <p>{product.description}</p>
              <AddToBagButton productId={product.id} availability={product.availability} showQuantity price={formatPrice(product.priceKobo)} variant="light" onAdded={close} />
              <Link className="text-link" href={`/shop/${product.id}`} onClick={close}>See full details</Link>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
