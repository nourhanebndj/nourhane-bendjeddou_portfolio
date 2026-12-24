// Pas de "use client" ici : utilisable côté serveur (page.js) et côté client (components.js)
export const files = {
  HTML5: "html5", CSS3: "css3", JavaScript: "javascript", PHP: "php", Laravel: "laravel", WordPress: "wordpress",
  Elementor: "elementor", Flutter: "flutter", Dart: "dart", React: "react", "React Native": "react", Python: "python",
  SQL: "sql", MySQL: "mysql", MongoDB: "mongodb", R: "r", Pandas: "pandas", "Power BI": "powerbi", Excel: "excel",
  WooCommerce: "woocommerce", Divi: "divi", Bloc: "bloc", Provider: "provider",
  NumPy: "numpy", Seaborn: "seaborn", Matplotlib: "matplotlib",
};
export const hasIcon = (n) => !!files[n];
export const slug = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");