import { defineField, defineType } from "sanity";

export default defineType({
  name: "storeSettings",
  title: "Store settings",
  type: "document",
  fields: [
    defineField({ name: "storeName", title: "Store name", type: "string", initialValue: "Eunice's Store" }),
    defineField({ name: "contactEmail", title: "Customer support email", type: "string" }),
    defineField({ name: "contactPhone", title: "Customer support phone", type: "string" }),
    defineField({ name: "instagramUrl", title: "Instagram URL", type: "url" }),
    defineField({ name: "tiktokUrl", title: "TikTok URL", type: "url" }),
    defineField({ name: "supportHours", title: "Support hours", type: "string" }),
    defineField({ name: "shippingSummary", title: "Shipping summary", type: "text", rows: 3 }),
    defineField({ name: "returnsSummary", title: "Returns summary", type: "text", rows: 3 }),
    defineField({ name: "announcement", title: "Store announcement", type: "string" }),
  ],
  preview: { prepare: () => ({ title: "Store settings" }) },
});
