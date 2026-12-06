import Link from "next/link";
import Image from "next/image";
import { products } from "../lib/products";
export default function HomeSocialLinks() {
  return <section className="home-social section" aria-labelledby="home-social-heading">
    <div className="home-social-copy"><span className="eyebrow">Follow along</span><h2 id="home-social-heading">A little more of the good stuff.</h2><p>New finds, familiar corners and ideas for making your space feel like yours.</p><div className="home-social-links"><a href="https://www.instagram.com/_inmyfiles/" target="_blank" rel="noopener noreferrer">Instagram ↗</a><a href="https://www.tiktok.com/@_inmyfiles" target="_blank" rel="noopener noreferrer">TikTok ↗</a></div></div>
    <div className="home-social-images" aria-label="A look at the collection">{products.map((product,index)=><Link href={`/shop/${product.id}`} className={`home-social-image home-social-image-${index+1}`} key={product.id}><Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 700px) 30vw, 18vw"/></Link>)}</div>
  </section>;
}
