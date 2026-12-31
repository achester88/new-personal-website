// @ts-check
import { defineConfig, envField } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { typst } from "astro-typst";
import { loadEnv } from "vite";

const e = loadEnv(process.env.NODE_ENV || "", process.cwd(), "");
const { SITE, URL_BASE } = e;

const EnvStr = (optional = true) =>
  envField.string({ context: "client", access: "public", optional });
const MustEnvStr = (optional = false) => EnvStr(optional);

export default defineConfig({
  prefetch: {
    prefetchAll: true,
  },
  site: SITE,
  base: URL_BASE,
  redirects: {
    "/blog": "/article",
    "/blog/create-nil-lang": "/article/create-nil-lang",
    "/card-redirect": "/",
  },
  env: {
    schema: {
      SITE: MustEnvStr(),
      URL_BASE: EnvStr(),
      SITE_TITLE: EnvStr(),
      SITE_INDEX_TITLE: EnvStr(),
      SITE_DESCRIPTION: EnvStr(),
      BACKEND_ADDR: EnvStr(),
      BAIDU_VERIFICATION_CODE: EnvStr(),
    },
  },
  integrations: [
    sitemap(),
    typst({
      mode: {
        default: "html",
        detect: () => "html",
      },
    }),
  ],
  vite: {
    build: {
      assetsInlineLimit(filePath, content) {
        const KB = 1024;
        return content.length < (filePath.endsWith(".css") ? 100 * KB : 4 * KB);
      },
    },
    ssr: {
      external: ["@myriaddreamin/typst-ts-node-compiler"],
      noExternal: ["@fontsource-variable/inter"],
    },
  },
});
