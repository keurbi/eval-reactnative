module.exports = function (api) {
  api.cache(true);
  return {
    // NativeWind fournit un preset Babel (il renvoie un objet avec 'plugins').
    // Le placer dans 'presets' évite l'erreur: ".plugins is not a valid Plugin property".
    presets: ["babel-preset-expo", "nativewind/babel"],
  };
};
