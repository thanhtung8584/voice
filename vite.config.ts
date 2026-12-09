import { defineConfig } from 'vite';
export default defineConfig({base:'./',worker:{format:'es'},optimizeDeps:{exclude:['@mintplex-labs/piper-tts-web']}});
