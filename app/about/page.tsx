import SiteShell from "../components/SiteShell";
import Image from "next/image";
import { products } from "../lib/products";

export const metadata = { title: "About us", description: "Get to know Eunice's Store and our approach to everyday living." };

export default function AboutPage() {
  return <SiteShell><main>
    <section className="page-hero"><span className="eyebrow">Our point of view</span><h1>Good things.<br/>Good reasons.</h1><p>Thoughtful pieces for the everyday spaces and small rituals that make a place feel like yours.</p></section>
    <section className="about-feature"><div className="about-feature-image"><Image src={products[1].image} alt={products[1].imageAlt} fill sizes="(max-width: 700px) 100vw, 50vw"/></div><div className="about-feature-copy"><span className="eyebrow">The way we see it</span><h2>Less noise. More intention.</h2><p>We believe the things we live with should earn their place. That means thoughtful textures, useful details and pieces that work naturally with the home you already have.</p><p>Our approach is simple: choose well, make the details clear and make the experience of finding something lovely feel just as considered as the piece itself.</p></div></section>
    <section className="content-page"><h2>Value is in the details.</h2><p>From product imagery and descriptions to delivery information and aftercare, we want you to know what you are choosing and feel looked after throughout the experience.</p><h2>Make yourself at home.</h2><p>Whether you are refreshing a room or finding one finishing touch, we are here to help you find something that feels right.</p></section>
  </main></SiteShell>;
}
