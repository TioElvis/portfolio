// @ts-check
import { defineConfig, envField } from "astro/config";
import react from "@astrojs/react";
import vercel from "@astrojs/vercel";
import tailwindcss from "@tailwindcss/vite";

const publicString = (optional = false) =>
  envField.string({ context: "server", access: "public", optional });

export default defineConfig({
  adapter: vercel(),
  integrations: [react()],
  i18n: {
    locales: ["en", "es", "it"],
    defaultLocale: "en",
    routing: { prefixDefaultLocale: false },
  },
  env: {
    schema: {
      GITHUB_URL: publicString(),
      LINKEDIN_URL: publicString(),
      YOUTUBE_URL: publicString(),
      YOUTUBE_CHANNEL_ID: publicString(),
      GITHUB_TOKEN: envField.string({ context: "server", access: "secret", optional: true }),
    },
  },
  vite: { plugins: [tailwindcss()] },
});
