import { defineConfig } from 'vite';
export default defineConfig(({ isPreview }) => ({
  // Preview real directory indexes without falling back to the Chinese homepage on 404.
  appType: isPreview ? 'mpa' : 'spa',
}));
