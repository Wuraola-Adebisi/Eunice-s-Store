import { defineField, defineType } from "sanity";

export default defineType({
  name: "category",
  title: "Categories",
  type: "document",
  orderings: [{ title: "Display order", name: "displayOrder", by: [{ field: "sortOrder", direction: "asc" }] }],
  fields: [
    defineField({ name: "title", title: "Category name", type: "string", validation: (rule) => rule.required().max(60) }),
    defineField({ name: "slug", title: "URL slug", type: "slug", options: { source: "title" }, validation: (rule) => rule.required() }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
    defineField({ name: "image", title: "Category image", type: "image", options: { hotspot: true }, fields: [{ name: "alt", title: "Alternative text", type: "string" }] }),
    defineField({ name: "sortOrder", title: "Display order", type: "number", initialValue: 100, validation: (rule) => rule.integer() }),
    defineField({ name: "isActive", title: "Show in store filters", type: "boolean", initialValue: true }),
  ],
  preview: { select: { title: "title", media: "image" } },
});
