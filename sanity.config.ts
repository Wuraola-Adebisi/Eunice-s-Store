"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./sanity/schemas";
import { storeStructure } from "./sanity/structure";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "missing-project-id";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export default defineConfig({
  name: "eunices-store",
  title: "Eunice's Store",
  projectId,
  dataset,
  basePath: "/studio",
  plugins: [structureTool({ structure: storeStructure }), visionTool()],
  schema: { types: schemaTypes },
});
