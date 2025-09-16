import { defineCollection, z } from "astro:content";
import path from "node:path";
import { glob } from "astro/loaders";

const imagesPaths = defineCollection({
  schema: z.object({
    filepath: z.string(),
  }),

  loader: async () => {
    const imageImports = Object.entries(import.meta.glob("@gallery/*.jpg"));

    const items = imageImports.map(([filepath, imageImport]) => {
      const filename = path.basename(filepath);

      return {
        id: filename,
        filepath: filepath,
      };
    });
    return items;
  },
});

export const collections = { imagesPaths };
