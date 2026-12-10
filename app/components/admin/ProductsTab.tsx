"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Eye, EyeOff, Plus, Trash2 } from "lucide-react";
import type { ProductRecord } from "../../lib/cms";
import { Text } from "./fields";
import { adminCall, reloadTo, slugify } from "./adminApi";

export default function ProductsTab({ products }: { products: ProductRecord[] }) {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [edited, setEdited] = useState(false);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function run(work: () => Promise<void>) {
    setBusy(true); setMsg("");
    try { await work(); } catch (e) { setMsg((e as Error).message); }
    setBusy(false);
  }

  const create = () => run(async () => {
    const address = slug || slugify(name);
    if (!name.trim()) throw new Error("Give the product a name first.");
    await adminCall("/api/admin/products", "POST", { slug: address, name });
    reloadTo(`product:${address}`);
  });

  const setPublished = (product: ProductRecord, published: boolean) => run(async () => {
    if (published && (!product.image || !(product.priceKobo > 0))) throw new Error("Add a main photo and a price before publishing.");
    await adminCall("/api/admin/content", "PUT", { key: `product:${product.id}`, value: { ...product, published } });
    reloadTo("products");
  });

  const move = (index: number, step: -1 | 1) => run(async () => {
    const ids = products.map((p) => p.id);
    const target = index + step;
    [ids[index], ids[target]] = [ids[target], ids[index]];
    await adminCall("/api/admin/products", "PUT", { ids });
    reloadTo("products");
  });

  const remove = (product: ProductRecord) => run(async () => {
    if (!window.confirm(`Delete "${product.name}" for good? Its page and all its text go. Orders already placed keep their own record of it. Unpublish instead if you may want it back.`)) return;
    await adminCall("/api/admin/products", "DELETE", { slug: product.id });
    reloadTo("products");
  });

  return (
    <section className="ed-pages">
      <p className="ed-intro">Every product in the shop. Hidden products cannot be seen or bought, and their address shows a not found page. Use the arrows to change the order they appear in.</p>
      {msg && <p role="alert" className="ed-error">{msg}</p>}
      <ul className="ed-rows">
        {products.map((product, index) => (
          <li key={product.id} className="ed-row-card">
            <div className="ed-row-main">
              <strong>{product.name}</strong>
              <small>/shop/{product.id} · {product.published === false ? "Hidden" : "Live"}{typeof product.stock === "number" ? ` · ${product.stock} in stock` : ""}</small>
            </div>
            <div className="ed-item-tools">
              <button type="button" className="ed-icon" aria-label={`Move ${product.name} up`} disabled={busy || index === 0} onClick={() => move(index, -1)}><ArrowUp size={16} /></button>
              <button type="button" className="ed-icon" aria-label={`Move ${product.name} down`} disabled={busy || index === products.length - 1} onClick={() => move(index, 1)}><ArrowDown size={16} /></button>
              <button type="button" className="ed-btn" disabled={busy} onClick={() => setPublished(product, product.published === false)}>{product.published === false ? <><Eye size={16} aria-hidden="true" /> Publish</> : <><EyeOff size={16} aria-hidden="true" /> Unpublish</>}</button>
              <button type="button" className="ed-btn" onClick={() => reloadTo(`product:${product.id}`)}>Edit</button>
              <button type="button" className="ed-icon ed-danger" aria-label={`Delete ${product.name}`} disabled={busy} onClick={() => remove(product)}><Trash2 size={16} /></button>
            </div>
          </li>
        ))}
      </ul>
      <div className="ed-new">
        <h2>Add a product</h2>
        <div className="ed-grid">
          <Text label="Product name" value={name} onChange={(v) => { setName(v); if (!edited) setSlug(slugify(v)); }} />
          <Text label="Web address" value={slug} onChange={(v) => { setEdited(true); setSlug(slugify(v)); }} hint={`The page will live at /shop/${slug || "your-product"}. It cannot be changed later, because orders and reviews point to it.`} />
        </div>
        <button type="button" className="ed-btn ed-primary" disabled={busy} onClick={create}><Plus size={16} aria-hidden="true" /> Add product</button>
        <p className="ed-hint">New products start hidden. Fill in the photos and text, then publish.</p>
      </div>
    </section>
  );
}
