/// <reference types="vite-plugin-svgr/client" />

interface ImportMetaEnv {
  VITE_API_BASE: string | undefined;
  readonly VITE_GOOGLE_MAPS_API_KEY: string;
  // Add other environment variables here
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
