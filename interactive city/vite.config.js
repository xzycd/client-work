import { defineConfig } from "vite";

const classicScript = {
  name: "classic-script",
  apply: "build",
  transformIndexHtml: {
    order: "post",
    handler: (html) =>
      html
        .replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/g, '<script defer src="$1"></script>')
        .replace(/ crossorigin(?=[ >])/g, (match, offset, source) =>
          source.slice(Math.max(0, offset - 120), offset).includes("fonts.gstatic.com") ? match : ""),
  },
};

// The built page must open from file://, where module scripts are blocked by CORS.
export default defineConfig({
  base: "./",
  plugins: [classicScript],
  build: {
    outDir: "../vilnius",
    emptyOutDir: true,
    modulePreload: false,
    cssCodeSplit: false,
    assetsInlineLimit: 0,
    rollupOptions: {
      output: { format: "iife", inlineDynamicImports: true },
    },
  },
});
