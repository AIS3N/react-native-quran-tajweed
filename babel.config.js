module.exports = (api) => {
  // Jest sets env to "test" — use the RN preset, which compiles ESM → CommonJS
  // for the node test runtime. For library builds, use the builder-bob preset.
  const isTest = api.env('test');
  return {
    presets: [
      isTest
        ? 'module:@react-native/babel-preset'
        : 'module:react-native-builder-bob/babel-preset',
    ],
  };
};
