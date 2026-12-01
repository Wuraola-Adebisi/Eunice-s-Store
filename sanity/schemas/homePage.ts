import { defineField, defineType } from "sanity";

export default defineType({
  name: "homePage",
  title: "Homepage",
  type: "document",
  fields: [
    defineField({ name: "heroEyebrow", title: "Hero eyebrow", type: "string" }),
    defineField({ name: "heroTitle", title: "Hero heading", type: "string", validation: (rule) => rule.max(100) }),
    defineField({ name: "heroDescription", title: "Hero description", type: "text", rows: 3 }),
    defineField({ name: "heroImage", title: "Hero image", type: "image", options: { hotspot: true }, fields: [{ name: "alt", title: "Alternative text", type: "string" }] }),
    defineField({ name: "offerEnabled", title: "Show welcome offer", type: "boolean", initialValue: true }),
    defineField({ name: "offerEyebrow", title: "Offer eyebrow", type: "string" }),
    defineField({ name: "offerTitle", title: "Offer heading", type: "string" }),
    defineField({ name: "offerDescription", title: "Offer description", type: "text", rows: 2 }),
    defineField({ name: "offerImage", title: "Offer image", type: "image", options: { hotspot: true }, fields: [{ name: "alt", title: "Alternative text", type: "string" }] }),
    defineField({ name: "offerCode", title: "Offer code", type: "string" }),
    defineField({ name: "featuredProducts", title: "Featured products", type: "array", of: [{ type: "reference", to: [{ type: "product" }] }], validation: (rule) => rule.max(4) }),
  ],
  preview: { prepare: () => ({ title: "Homepage content" }) },
});
