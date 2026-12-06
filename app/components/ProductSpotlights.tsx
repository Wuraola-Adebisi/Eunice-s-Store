import { getAllProducts, getSettings } from "../lib/cms";
import ProductSpotlight from "./ProductSpotlight";

export default async function ProductSpotlights() {
  const [products, settings] = await Promise.all([getAllProducts(), getSettings()]);
  return <div id="shop">{products.map((product, index) => <ProductSpotlight key={product.id} product={product} settings={settings} index={index} />)}</div>;
}
