import { defineConfig } from 'wxt';

export default defineConfig({
  srcDir: 'src',
  outDir: '.output',
  entrypointsDir: '.',

  manifest: {
    name: '__MSG_extName__',
    description: '__MSG_extDescription__',
    default_locale: 'en',
    author: 'Marcin Słowikowski',
    permissions: ['storage'],
    icons: {
      16: 'assets/icons/icon-16.png',
      32: 'assets/icons/icon-32.png',
      48: 'assets/icons/icon-48.png',
      128: 'assets/icons/icon-128.png',
    },
    web_accessible_resources: [
      {
        resources: ['modules/*.js'],
        matches: ['https://www.netflix.com/*'],
      },
    ],
  },
  zip: {
    name: 'linguaflix',
  },
  suppressWarnings: {
    firefoxDataCollection: true,
  },
});
