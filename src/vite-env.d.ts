/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ACCESS_LOG_ENDPOINT?: string
  readonly VITE_APP_VERSION?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
