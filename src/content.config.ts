import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const images = defineCollection({
  loader: async () => {
    const imageImports = Object.entries(
      import.meta.glob("./assets/gallery/*.jpg", { eager: true })
    );

    const items = imageImports.map(([filepath, imageImport]) => {
      const filename = filepath.split("/").slice(-1)[0];

      return {
        id: filename,
        image: imageImport.default,
      };
    });
    return items;
  },
});

export const collections = { images };
