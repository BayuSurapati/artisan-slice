// Semua isi game: bahan, menu, pesanan pelanggan, dan teks prinsip desain.
// Ubah file ini untuk menambah pizza atau pelanggan baru.

// kind: sauce | cheese | top. Penanda (meat, nut, hot, wet, ...) menentukan semua aturan diet dan pedas.
export const ING = {
  tomato:   { n: 'Classic tomato', kind: 'sauce', tab: 'Sauce' },
  sambal:   { n: 'Sambal tomato', kind: 'sauce', tab: 'Sauce', hot: 1 },
  peanut:   { n: 'Peanut satay', kind: 'sauce', tab: 'Sauce', nut: 1 },
  garlic:   { n: 'Garlic white', kind: 'sauce', tab: 'Sauce', dairy: 1, tag: 'dairy' },
  milk:     { n: 'Condensed milk', kind: 'sauce', tab: 'Sauce', dairy: 1, tag: 'sweet' },
  mozz:     { n: 'Mozzarella', kind: 'cheese', tab: 'Cheese', dairy: 1 },
  vcheese:  { n: 'Vegan cheese', kind: 'cheese', tab: 'Cheese' },
  nocheese: { n: 'No cheese', kind: 'cheese', tab: 'Cheese' },
  blue:     { n: 'Gorgonzola', kind: 'top', tab: 'Cheese', dairy: 1 },
  grated:   { n: 'Grated cheese', kind: 'top', tab: 'Cheese', dairy: 1 },
  rendang:  { n: 'Beef rendang', kind: 'top', tab: 'Protein', meat: 1, hot: 1 },
  chicken:  { n: 'Satay chicken', kind: 'top', tab: 'Protein', meat: 1 },
  threecup: { n: 'Three-cup chicken', kind: 'top', tab: 'Protein', meat: 1, wine: 1, tag: 'rice wine' },
  pepperoni:{ n: 'Beef pepperoni', kind: 'top', tab: 'Protein', meat: 1 },
  pork:     { n: 'Lu rou pork', kind: 'top', tab: 'Protein', meat: 1, pork: 1, tag: 'pork' },
  tuna:     { n: 'Tuna rica', kind: 'top', tab: 'Protein', fish: 1, hot: 2 },
  tempe:    { n: 'Crispy tempe', kind: 'top', tab: 'Protein' },
  tofu:     { n: 'Fried tofu', kind: 'top', tab: 'Protein' },
  egg:      { n: 'Boiled egg', kind: 'top', tab: 'Garden', egg: 1 },
  basil:    { n: 'Lemon basil', kind: 'top', tab: 'Garden' },
  corn:     { n: 'Sweet corn', kind: 'top', tab: 'Garden' },
  mushroom: { n: 'Mushroom', kind: 'top', tab: 'Garden' },
  beans:    { n: 'Green beans', kind: 'top', tab: 'Garden' },
  greens:   { n: 'Pickled greens', kind: 'top', tab: 'Garden' },
  shallots: { n: 'Fried shallots', kind: 'top', tab: 'Garden' },
  chili:    { n: "Bird's eye chili", kind: 'top', tab: 'Finish', hot: 1 },
  eggplant: { n: 'Balado eggplant', kind: 'top', tab: 'Finish', hot: 2, wet: 1 },
  matah:    { n: 'Sambal matah', kind: 'top', tab: 'Finish', hot: 2, wet: 1 },
  kecap:    { n: 'Kecap manis', kind: 'top', tab: 'Finish', wet: 1 },
  oil:      { n: 'Chili oil', kind: 'top', tab: 'Finish', hot: 1, wet: 1 },
  sprinkles:{ n: 'Chocolate sprinkles', kind: 'top', tab: 'Finish', dairy: 1, tag: 'sweet' },
  nuts:     { n: 'Crushed peanuts', kind: 'top', tab: 'Finish', nut: 1 }
};
export const DIET = {
  vegetarian: { n: 'Vegetarian', ic: 'leaf', bad: i => i.meat || i.fish },
  vegan:      { n: 'Vegan', ic: 'sprout', bad: i => i.meat || i.fish || i.egg || i.dairy },
  halal:      { n: 'Halal', ic: 'moon', bad: i => i.pork || i.wine },
  nonut:      { n: 'No peanut', ic: 'nut', bad: i => i.nut }
};
// Batas jarum oven (0-100) dan tulisannya.
export const BAKE = { raw: [0, 45, 'Raw'], golden: [45, 74, 'Golden'], burnt: [74, 100, 'Burnt'] };
// Mangkuk di rak dapur. Urutannya tetap, supaya pemain cepat hafal.
export const SHELF = { sauces: ['tomato', 'peanut', 'garlic'], tops: ['rendang', 'chicken', 'tempe', 'mushroom', 'corn', 'eggplant', 'basil', 'chili'] };
// photo: nama file di public/photos (tanpa .webp). Versi -small dipakai di kartu menu.
export const MENU = [
  { id: 'rendang', photo: 'rendang-royale', n: 'Rendang Royale', from: 'Padang, West Sumatra', d: 'Slow-cooked spiced beef with crispy fried shallots', price: 15.5, sauce: 'tomato', cheese: 'mozz', tops: ['rendang', 'shallots'] },
  { id: 'sate', photo: 'sate-madura', n: 'Sate Madura', from: 'Madura, East Java', d: 'Chicken satay on peanut sauce with a sweet soy drizzle', price: 14.5, sauce: 'peanut', cheese: 'mozz', tops: ['chicken', 'shallots', 'kecap'] },
  { id: 'tempe', photo: 'tempe-sambal-matah', n: 'Tempe Sambal Matah', from: 'Bali', d: 'Crispy tempe, raw Balinese chili relish, lemon basil', price: 13.5, sauce: 'tomato', cheese: 'mozz', tops: ['tempe', 'matah', 'basil'] },
  { id: 'terong', photo: 'terong-balado', n: 'Terong Balado', from: 'West Sumatra', d: 'Chili-glazed eggplant with tofu and fried shallots', price: 12.9, sauce: 'tomato', cheese: 'nocheese', tops: ['eggplant', 'tofu', 'shallots'] },
  { id: 'gado', photo: 'gado-gado-garden', n: 'Gado-Gado Garden', from: 'Jakarta, Java', d: 'Garden vegetables and egg on peanut sauce', price: 13.5, sauce: 'peanut', cheese: 'nocheese', tops: ['egg', 'beans', 'corn'] },
  { id: 'cakalang', photo: 'cakalang-rica-rica', n: 'Cakalang Rica-Rica', from: 'Manado, North Sulawesi', d: "Spicy tuna, bird's eye chili and lemon basil", price: 15.9, sauce: 'tomato', cheese: 'mozz', tops: ['tuna', 'chili', 'basil'] },
  { id: 'margherita', photo: 'margherita', n: 'Margherita', from: 'Naples, Italy', d: 'Tomato, mozzarella and basil, the way it started', price: 14.5, sauce: 'tomato', cheese: 'mozz', tops: ['basil'] },
  { id: 'pepperoni', photo: 'beef-pepperoni', n: 'Beef Pepperoni', from: 'House classic', d: 'Beef pepperoni and mozzarella on classic tomato', price: 12.9, sauce: 'tomato', cheese: 'mozz', tops: ['pepperoni'] },
  { id: 'quattro', photo: 'quattro-formaggi', n: 'Quattro Formaggi', from: 'Italy', d: 'Mozzarella, gorgonzola and grated cheese on garlic white', price: 13.9, sauce: 'garlic', cheese: 'mozz', tops: ['blue', 'grated'] },
  { id: 'threecup', photo: 'three-cup-chicken', n: 'Three-Cup Chicken', from: 'Taiwan', d: 'Sesame-soy chicken with basil and red chili', price: 14.9, sauce: 'garlic', cheese: 'mozz', tops: ['threecup', 'basil', 'chili'] },
  { id: 'lurou', photo: 'lu-rou', n: 'Lu Rou', from: 'Taiwan', d: 'Braised pork with pickled mustard greens', price: 14.9, sauce: 'garlic', cheese: 'mozz', tops: ['pork', 'greens'] },
  { id: 'martabak', photo: 'martabak-manis', n: 'Martabak Manis Pizza', from: 'Indonesian street dessert', d: 'Chocolate sprinkles, cheese, peanuts and condensed milk', price: 8.9, sauce: 'milk', cheese: 'nocheese', tops: ['sprinkles', 'nuts', 'grated'] }
];
// Pesanan pelanggan. lv: urutan dalam shift (satu pelanggan diambil acak dari tiap lv).
// tops: [bahan, jumlah, sisi]. Sisi 'L' atau 'R' untuk half and half, kosong untuk seluruh pizza.
export const ORDERS = [
  { id: 'mia', lv: 0, who: 'Mia', sauce: 'tomato', cheese: true, tops: [['corn', 4]], say: 'Cheese and corn, please! Nothing else.' },
  { id: 'dimas', lv: 0, who: 'Dimas', sauce: 'tomato', cheese: true, tops: [['rendang', 4]], say: 'Quick lunch. Rendang with plenty of cheese.' },
  { id: 'lukas', lv: 1, who: 'Lukas', sauce: 'tomato', cheese: false, tops: [['eggplant', 3], ['basil', 3]], say: 'I am vegan, so no cheese. Eggplant and basil, please.' },
  { id: 'meiling', lv: 1, who: 'Mei-Ling', sauce: 'garlic', cheese: true, tops: [['mushroom', 4], ['basil', 2]], say: 'Garlic white with mushrooms. No peanut, I am allergic.' },
  { id: 'sari', lv: 2, who: 'Sari', sauce: 'tomato', cheese: true, tops: [['tempe', 3, 'L'], ['rendang', 3, 'R']], say: 'Half and half! Tempe on the left, rendang on the right.' },
  { id: 'tom', lv: 2, who: 'Tom', sauce: 'peanut', cheese: true, tops: [['mushroom', 3, 'L'], ['chicken', 3, 'R']], say: 'Peanut sauce. Mushroom on the left, satay chicken on the right.' },
  { id: 'yuchen', lv: 3, who: 'Yu-Chen', sauce: 'garlic', cheese: true, tops: [['chicken', 3, 'L'], ['tempe', 3, 'R'], ['chili', 4]], say: 'Chicken left, tempe right, and chili all over. Yes, Indonesian spicy.' },
  { id: 'arif', lv: 3, who: 'Arif', sauce: 'tomato', cheese: true, tops: [['eggplant', 3, 'L'], ['corn', 3, 'R'], ['basil', 3]], say: 'For the team: eggplant left, corn right, basil everywhere.' }
];
export const PRINCIPLES = [
  ['chili', 'Iconic representation and mental model', 'The ticket shows ingredients as pictures, the same pictures you see on the bowls. Diet and spice on the menu are always an icon plus a word.'],
  ['swap', "Hick's Law and chunking", 'Twelve bowls in three groups: sauce, cheese and toppings. The shelf never changes, so your hand learns it.'],
  ['right', 'Progressive disclosure', 'You get one hint at a time, and the half-and-half line appears only when a customer asks for it.'],
  ['lock', 'Constraints', 'Toppings only stick to the pizza. Dropped anywhere else they go back to the bowl, and plain dough cannot go into the oven.'],
  ['check', 'Forgiveness', 'Drag a topping off the pizza, move it, or press Undo. Nothing is final until the pizza is in the oven.'],
  ['person', "Fitts's Law", 'The pizza and the oven are the things you aim at most, so they are the biggest targets on the screen.'],
  ['clock', 'Visibility of system status', 'Ticket lines tick off while you work, and the needle shows how far the crust is baked.'],
  ['star', 'Affordance and aesthetics', 'Sauce smears, cheese sprinkles and the pizza slides. Everything moves the way it would in a real kitchen.']
];
