import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://touche-monocouche.com",
  trailingSlash: "ignore",
  output: "static",

  i18n: {
    locales: ["fr", "ar"],
    defaultLocale: "fr",
    routing: {
      prefixDefaultLocale: false,
      fallbackType: "rewrite",
    },
    fallback: {
      ar: "fr",
    },
  },

  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "fr",
        locales: {
          fr: "fr-DZ",
          ar: "ar-DZ",
        },
      },
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  build: {
    inlineStylesheets: "auto",
    assets: "_assets",
  },

  compressHTML: true,
});
