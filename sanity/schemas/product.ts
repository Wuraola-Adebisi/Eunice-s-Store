import { defineField, defineType } from "sanity";

export default defineType({
  name: "product",
  title: "Products",
  type: "document",
  groups: [
    { name: "details", title: "Product details", default: true },
    { name: "pricing", title: "Pricing & availability" },
    { name: "media", title: "Images" },
    { name: "search", title: "Search & SEO" },
  ],
  orderings: [
    { title: "Store order", name: "storeOrder", by: [{ field: "sortOrder", direction: "asc" }] },
    { title: "Newest first", name: "newest", by: [{ field: "_createdAt", direction: "desc" }] },
    { title: "Price: low to high", name: "priceAsc", by: [{ field: "price", direction: "asc" }] },
  ],
  fields: [
    defineField({ name: "name", title: "Product name", type: "string", group: "details", validation: (rule) => rule.required().max(90) }),
    defineField({ name: "slug", title: "URL slug", type: "slug", group: "details", options: { source: "name", maxLength: 96 }, validation: (rule) => rule.required() }),
    defineField({ name: "shortDescription", title: "Short description", type: "text", rows: 2, group: "details", validation: (rule) => rule.required().max(180) }),
    defineField({ name: "description", title: "Full description", type: "text", rows: 5, group: "details" }),
    defineField({ name: "category", title: "Category", type: "reference", to: [{ type: "category" }], group: "details", validation: (rule) => rule.required() }),
    defineField({ name: "sku", title: "SKU", type: "string", group: "details" }),
    defineField({ name: "price", title: "Price (NGN)", type: "number", group: "pricing", validation: (rule) => rule.required().min(0).precision(2) }),
    defineField({ name: "compareAtPrice", title: "Previous price (NGN)", type: "number", group: "pricing", validation: (rule) => rule.min(0).precision(2) }),
    defineField({ name: "currency", title: "Currency", type: "string", group: "pricing", initialValue: "NGN", readOnly: true }),
    defineField({ name: "availability", title: "Availability", type: "string", group: "pricing", initialValue: "inStock", options: { layout: "radio", list: [{ title: "In stock", value: "inStock" }, { title: "Out of stock", value: "outOfStock" }, { title: "Coming soon", value: "comingSoon" }] } }),
    defineField({ name: "isActive", title: "Show in store", type: "boolean", group: "pricing", initialValue: true }),
    defineField({ name: "isFeatured", title: "Feature on homepage", type: "boolean", group: "pricing", initialValue: false }),
    defineField({ name: "sortOrder", title: "Display order", type: "number", group: "pricing", initialValue: 100, validation: (rule) => rule.integer() }),
    defineField({ name: "image", title: "Main product image", type: "image", group: "media", options: { hotspot: true }, validation: (rule) => rule.required(), fields: [{ name: "alt", title: "Alternative text", type: "string", validation: (rule) => rule.required() }] }),
    defineField({ name: "gallery", title: "Additional images", type: "array", group: "media", of: [{ type: "image", options: { hotspot: true }, fields: [{ name: "alt", title: "Alternative text", type: "string" }] }] }),
    defineField({ name: "tags", title: "Search tags", type: "array", group: "search", of: [{ type: "string" }], options: { layout: "tags" } }),
    defineField({ name: "seoTitle", title: "SEO title", type: "string", group: "search", validation: (rule) => rule.max(60) }),
    defineField({ name: "seoDescription", title: "SEO description", type: "text", rows: 2, group: "search", validation: (rule) => rule.max(160) }),
  ],
  preview: {
    select: { title: "name", subtitle: "category.title", media: "image" },
    prepare({ title, subtitle, media }) { return { title, subtitle: subtitle || "Uncategorised product", media }; },
  },
});
