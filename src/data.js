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
export const TABS = ['Sauce', 'Cheese', 'Protein', 'Garden', 'Finish'];
export const DIET = {
  vegetarian: { n: 'Vegetarian', ic: 'leaf', bad: i => i.meat || i.fish },
  vegan:      { n: 'Vegan', ic: 'sprout', bad: i => i.meat || i.fish || i.egg || i.dairy },
  halal:      { n: 'Halal', ic: 'moon', bad: i => i.pork || i.wine },
  nonut:      { n: 'No peanut', ic: 'nut', bad: i => i.nut }
};
export const SIZE = {
  S: { n: 'Small 10"', slices: 6, min: 1, max: 2, price: 11.9, r: 56 },
  M: { n: 'Medium 12"', slices: 8, min: 2, max: 3, price: 15.9, r: 72 },
  L: { n: 'Large 14"', slices: 10, min: 3, max: 4, price: 20.7, r: 88 }
};
export const BAKE = { raw: [0, 42, 'Raw'], soft: [42, 57, 'Soft'], golden: [57, 73, 'Golden'], well: [73, 87, 'Well done'], burnt: [87, 101, 'Burnt'] };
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
// all: diet untuk seluruh pizza. W: pizza utuh. L / R: setengah kiri / kanan. lv: urutan dalam shift (0-4).
export const ORDERS = [
  { id: 'dimas', lv: 0, who: 'Dimas', p: 1, bake: 'golden', all: ['halal'], W: { must: ['rendang', 'shallots'], hot: [0, 1] }, say: 'Long morning, quick lunch. Rendang and fried shallots, and please keep it halal.' },
  { id: 'mia', lv: 0, who: 'Mia', p: 2, bake: 'soft', all: [], W: { must: ['corn', 'mozz'], diet: ['vegetarian'], hot: [0, 0] }, say: 'Corn and mozzarella for me and my brother. Nothing spicy at all!' },
  { id: 'lukas', lv: 1, who: 'Lukas', p: 2, bake: 'golden', all: [], W: { must: ['eggplant', 'tofu'], diet: ['vegan'] }, say: 'We are both vegan. Balado eggplant and tofu. Careful with the cheese!' },
  { id: 'yuchen', lv: 1, who: 'Yu-Chen', p: 1, bake: 'well', all: [], W: { must: ['tuna'], hot: [3, 3] }, say: 'Manado-style tuna with three chilies. Yes, Indonesian spicy. Well done, please.' },
  { id: 'sari', lv: 2, who: 'Sari', p: 3, bake: 'golden', all: ['halal'], L: { must: ['tempe'], diet: ['vegetarian'] }, R: { must: ['rendang'] }, say: 'Three of us, one pizza. Vegetarian tempe on the left, rendang on the right.' },
  { id: 'tom', lv: 2, who: 'Tom', p: 2, bake: 'golden', all: [], L: { must: ['mushroom'], diet: ['vegan'], hot: [0, 0] }, R: { must: ['chicken', 'peanut'] }, say: 'Vegan mushroom on the left, no chili. Satay chicken with peanut sauce on the right.' },
  { id: 'meiling', lv: 3, who: 'Mei-Ling', p: 4, bake: 'golden', all: ['nonut'], L: { must: ['chicken'], hot: [0, 0] }, R: { must: ['pepperoni'], hot: [2, 3] }, say: 'Peanut allergy at our table, so none anywhere. Kids eat the left half, we eat the spicy right.' },
  { id: 'ratih', lv: 3, who: 'Oma Ratih', p: 4, bake: 'soft', all: [], L: { must: ['tempe', 'basil'], diet: ['vegan'] }, R: { must: ['pork', 'greens'] }, say: 'Braised pork and pickled greens on the right. My granddaughter is vegan, so tempe and basil on the left.' },
  { id: 'priya', lv: 4, who: 'Priya', p: 3, bake: 'well', all: [], L: { must: ['egg', 'peanut'], diet: ['vegetarian'], hot: [0, 0] }, R: { must: ['tuna', 'basil'], hot: [3, 3] }, say: 'Gado-gado style on the left, completely mild. Tuna and basil on the right, as hot as you go.' },
  { id: 'arif', lv: 4, who: 'Arif', p: 4, bake: 'soft', all: ['halal', 'nonut'], L: { must: ['eggplant', 'mushroom'], diet: ['vegan'], hot: [3, 3] }, R: { must: ['rendang', 'mozz'], hot: [1, 1] }, say: 'Team dinner. Vegan and very spicy on the left, gentle rendang on the right. Halal, no peanut.' }
];
export const FOLK_NEED = { S: '1 to 2 people', M: '2 to 3 people', L: '3 to 4 people' };
export const PRINCIPLES = [
  ['chili', 'Iconic representation and mental model', 'Diet and spice are always an icon plus a word. Pizza sizes are shown as people, not only inches.'],
  ['swap', "Hick's Law and chunking", 'Every ingredient sits behind one of five tabs, so you never choose from more than eight at a time.'],
  ['right', 'Progressive disclosure', 'Size first, then toppings, then the oven. Each step appears only when you need it.'],
  ['lock', 'Constraints', 'A fourth wet topping is locked, because the kitchen allows three to keep the crust crisp.'],
  ['check', 'Confirmation and forgiveness', 'Undo takes back every topping. The oven cannot be undone, so it asks first when something is missing.'],
  ['person', "Fitts's Law", 'The main action is the widest button on the screen and stays in reach of your thumb.'],
  ['clock', 'Visibility of system status', 'Steps, patience, spice level and wet toppings update with every tap. The open steps pull you to the finish.'],
  ['star', 'Affordance and aesthetics', 'Raised buttons look pressable, the pizza looks edible, and each topping lands on the half you choose.']
];
