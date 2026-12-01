import type { StructureResolver } from "sanity/structure";

export const storeStructure: StructureResolver = (S) =>
  S.list()
    .title("Eunice's Store")
    .items([
      S.documentTypeListItem("product").title("Products"),
      S.documentTypeListItem("category").title("Categories"),
      S.divider(),
      S.listItem()
        .title("Homepage")
        .id("homePage")
        .child(S.document().schemaType("homePage").documentId("homePage")),
      S.listItem()
        .title("Store settings")
        .id("storeSettings")
        .child(S.document().schemaType("storeSettings").documentId("storeSettings")),
    ]);
