/// <reference types="vite-plugin-svgr/client" />

interface ImportMetaEnv {
  VITE_API_BASE: string | undefined;
  readonly VITE_GOOGLE_MAPS_API_KEY: string;
  readonly VITE_VERCEL_SECRET: string;

}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
