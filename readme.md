# Astro 5: Image Collection Build Error Reproduction

**A minimal reproducible example of a build error in Astro 5 when using image collections with the `<Image />` component.**

## Description

This repository demonstrates a bug in **Astro 5** where:

- **`npm run dev`** works as expected.
- **`npm run build`** fails with an error related to image collections used in the `<Image />` component.

The issue occurs when creating a collection of images (e.g., via `src/content/config.ts`) and referencing them in an `<Image />` component. The error only manifests during the build process, not in development.

---

## Reproduction Steps

1. Clone this repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server (works fine):
   ```bash
   npm run dev
   ```
4. Attempt to build for production (fails when optimizing images):
   ```bash
   npm run build
   ```

---

## Expected vs. Actual Behavior

- **Expected:** The build process should complete successfully, as it does in development.
- **Actual:** The build process fails with an error related to image processing or collection resolution.

---

## Key Files

- [`src/content/config.ts`](./src/content/config.ts): Defines the image collection schema.
- [`src/pages/index.astro`](./src/pages/index.astro): Uses the `<Image />` component with images from the collection.

---

## Relevant Astro Documentation

- [Astro `<Image />` Component](https://docs.astro.build/en/guides/images/#image--picture)
- [Astro Content Collections](https://docs.astro.build/en/guides/content-collections/)
- [Astro Configuration Reference](https://docs.astro.build/en/reference/configuration-reference/)

---

## Used Images

This project includes the following images from Pexels for demonstration purposes:

- **House in London**: [`src/assets/gallery/pexels-ekrulila-31671970.jpg`](./src/assets/gallery/pexels-ekrulila-31671970.jpg) - Photo by [ekrulila](https://www.pexels.com/photo/charming-suburban-house-in-london-31671970/)
- **Chestnut in Hand**: [`src/assets/gallery/pexels-michael-obstoj-1772571864-33808948.jpg`](./src/assets/gallery/pexels-michael-obstoj-1772571864-33808948.jpg) - Photo by [Michael Obstoj](https://www.pexels.com/photo/close-up-of-chestnut-held-in-hand-outdoors-33808948/)
- **Iced Coffee**: [`src/assets/gallery/pexels-photo-32293012.jpg`](./src/assets/gallery/pexels-photo-32293012.jpg) - [Pexels Photo](https://www.pexels.com/photo/iced-coffee-in-a-glass-on-rustic-table-32293012/)
