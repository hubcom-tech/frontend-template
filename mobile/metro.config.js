const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);

config.resolver.alias = {
  ...config.resolver.alias,
  '@noble/hashes/crypto.js': '@noble/hashes/crypto',
  buffer: 'buffer',
  crypto: 'react-native-get-random-values',
};

module.exports = withNativeWind(config, { input: './src/styles/global.css' });
