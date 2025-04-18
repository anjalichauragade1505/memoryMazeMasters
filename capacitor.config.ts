
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.20696ad4d0254426bd0a297c2bbb8847',
  appName: 'Sustainable Living Assistant',
  webDir: 'dist',
  server: {
    url: 'https://20696ad4-d025-4426-bd0a-297c2bbb8847.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  android: {
    buildOptions: {
      keystorePath: null,
      keystoreAlias: null,
      keystorePassword: null,
      keystoreAliasPassword: null,
    }
  }
};

export default config;
