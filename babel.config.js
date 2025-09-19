module.exports = {
  presets: [
    'module:metro-react-native-babel-preset',
    '@babel/preset-typescript',
  ],
  plugins: [
    "add-react-displayname",
    "@freshpaint/freshpaint-react-native/plugin",
  ],
};
