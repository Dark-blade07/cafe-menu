// INTEGRATION HOOK: fetch live menu items here (GET /api/menu).
// [id, category, name, price in cents, icon, description]
// Photos load from images/<id>.jpg; the icon shows if a photo is missing.
const MENU = [
  ["caramel","Espresso","CARAMEL LATTE",250,"hot","Velvety espresso layered with house caramel and steamed milk."],
  ["hazelnut","Espresso","HAZELNUT LATTE",250,"cold","Chilled double shot poured over toasted hazelnut and cream."],
  ["americano","Espresso","AMERICANO",300,"hot","Rich double shot topped with filtered hot water."],
  ["mocha","Espresso","MOCHA",320,"hot","Espresso swirled with dark cocoa and silky microfoam."],
  ["jelly","Ice Blended","COFFEE JELLY",350,"cold","Creamy blended brew served over house espresso jelly."],
  ["mint","Ice Blended","MINT CHOCOLATE",380,"cold","Iced dark cocoa blended with cool garden mint."],
  ["cookies","Ice Blended","COOKIES & CREAM",380,"cold","Crushed cocoa biscuits folded into sweet chilled cream."],
  ["green","Tea","GREEN TEA",300,"tea","Steamed whole-leaf green tea with a bright grassy finish."],
  ["jasmine","Tea","JASMINE TEA",320,"tea","Fragrant jasmine blossoms steeped gently in soft water."],
  ["earl","Tea","EARL GREY",320,"tea","Classic black tea infused with citrus bergamot oil."],
  ["cupcake","Bakery","CUPCAKE",300,"cake","Dark cocoa sponge topped with whipped cream swirl and cherry."],
  ["croissant","Bakery","BUTTER CROISSANT",280,"bun","Flaky laminated pastry baked golden every morning."]
].map(([id,cat,name,price,icon,desc]) => ({id,cat,name,price,icon,desc}));

const ICONS = {
  hot:"M10 20h24v9a12 12 0 0 1-24 0zM34 23h3a5 5 0 0 1 0 10h-4M17 14q-3-4 0-8M27 14q-3-4 0-8",
  cold:"M12 14h24l-4 28H16zM14 24h20M26 14l5-10h6",
  tea:"M9 22h28c0 11-6 17-14 17S9 33 9 22zM37 25c8 0 7 9-3 9M8 43h30M23 22c-2-8 4-13 11-13 0 8-4 12-11 13",
  cake:"M12 27h24l-4 16H16zM11 27c-2-7 6-7 8-8 0-8 12-8 11 0 4 1 9 2 7 8M24 12V6h6",
  bun:"M5 34q19-37 38 0l-8 3q-11-17-22 0zM17 20l4 8M31 20l-4 8"
};
