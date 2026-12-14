import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.redchariots.people',
  appName: 'Red Chariots People',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
}

export default config
