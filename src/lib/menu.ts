export const categories = ['Starters and Appetisers', 'Maharashtrian Special', 'Indian Main Course', 'Dal', 'Tandoor and Kabab', 'Chinese Starters', 'Chinese Main Course', 'Roti and Rice', 'Desserts', 'Beverages', 'Soup and Combos'] as const;
export type Dish = { name: string; price: number; category: string; special: boolean; note: string };
// Transcribed from the seven-page VK Hotels PDF. J denotes Jevan Special.
const groups: { category: string; items: [string, number, boolean?, string?][] }[] = [
{category:categories[0],items:[['Papad',31],['Masala Papad',41],['Kurdi Papad',61],['Nagli Papad',61],['Matki Usal',181],['Kothambir Wadi',211],['Aalu Chi Wadi',221,true,'Seasonal availability'],['Soya Kantaki',221,true],['Kala Masala Shevga',321,true,'Seasonal availability'],['Aloo Bread Crum',261,true],['Cheese Ball',271]]},
{category:categories[1],items:[['Kadhi',151,true],['Wangi Batata Rassa',211],['Methi Batata',231],['Patal Bhaji',191],['Pithla',191],['Jhunka',191],['Patwadi Rassa',221,true],['Varhadi Veg',221],['Varhadi Paneer',271,true],['Fanas Bhaji',271],['Jalgaon Vangi Bhariat',221,true],['Ravan Pithla',241,true],['Khandeshi Dubuk Wadi',221],['Khandeshi Sev Bhaji',271],['Kala Masala Shevga',311],['Veg Kolhapuri',281],['Akha Masoor Kolhapuri',281,true],['Veg Maratha',281,true]]},
{category:categories[2],items:[['Aloo Gobi. Lasoni',211],['Tawa Veg',281],['Veg Hyderabadi',261],['Lasoni Palak',261,true],['Veg Anda Curry',281,true],['Paneer Butter Masala',291],['Palak Paneer',291,true],['Paneer Lababdar',291],['Veg Kofta',251],['Kadhai Paneer',291],['Paneer Bhurji',291],['Paneer Angara',321],['Malai Kofta',281],['Kumbh Kadai',281,true,'Mushroom'],['Sham Savera',321,true]]},
{category:categories[3],items:[['Dal Fry',171],['Dal Tadka',191],['Dal Kolhapuri',211],['Dal Dhaba',211,true]]},
{category:categories[4],items:[['Paneer Tikka',281],['Haryali Paneer Tikka',281],['Paneer Malai Tikka',281],['Garlic Paneer Tikka',281],['Tandoori Stuffed Mushroom',281],['Tandoor Platter',481],['Beetroot Kabab',261],['Hara Bhara Kabab',251],['Veg Shekh Kabab',271],['Makai Cheese Kabab',291]]},
{category:categories[5],items:[['Veg Manchurian',221],['Crispy Veg',221],['Crispy Corn',221],['Honey Chilli Potato',221],['Chilli Paneer',271],['Paneer 65',271],['BBQ Cottage Cheese Steak (VK)',291]]},
{category:categories[6],items:[['Veg Hakka Noodles',211],['Veg Fried Rice',211],['Veg Schezwan Noodles',221],['Veg Schezwan Fried Rice',221],['Burned Garlic Rice',241]]},
{category:categories[7],items:[['Fulka Roti Plain / Butter',18],['Bhakar-Jawar / Bajra',41],['Tandoori Roti-Plain / Butter',31],['Masala Biscuit Roti',51],['Tandoori Naan - Garlic. Mirchi. Pudina.',51],['Laccha Paratha - Garlic. Mirchi. Pudina.',51],['Cheese Chilli Naan',81],['Plain Rice',151],['Jeera Rice',161],['Gola Bhat',241,true],['Veg Tava Pulao',271],['Kondi Chi Khichdi',271,true],['Veg Biryani',261]]},
{category:categories[8],items:[['Puran Poli',111],['Jevan Special Kulfis (4 Flavours)',121,true],['Shrikhand',101],['Gulab Jamun',101],['Ice Cream (Vanilla, Butter Scotch)',101],['Khova Poli',131]]},
{category:categories[9],items:[['Soft Drink',51],['Masala Chaas',71],['Jaljeera Soda',71],['Solkadi',81],['1 Ltr Matka Masala Chaas',221,true]]},
{category:categories[10],items:[['Misal Pav',221],['Junka/Pitla Bhakar Combo',271],['Cream of Tomato Soup',151],['Veg Manchow Soup',161],['Hot & Sour Soup',161],['Lemon Coriander Soup',151]]},
];
export const dishes: Dish[] = groups.flatMap(group => group.items.map(([name, price, special = false, note = '']) => ({ name, price, special, note, category: group.category })));
export function filterMenu(category: string, query: string) {
 return dishes.filter(d => (category === 'All' || d.category === category) && d.name.toLowerCase().includes(query.trim().toLowerCase()));
}
