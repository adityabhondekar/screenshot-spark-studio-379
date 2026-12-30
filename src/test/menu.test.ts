import { describe, expect, it } from 'vitest';
import { categories, dishes, filterMenu } from '@/lib/menu';
describe('PDF menu and discovery',()=>{
 it('keeps all eleven requested categories',()=>{expect(categories).toHaveLength(11); for(const c of categories) expect(dishes.some(d=>d.category===c)).toBe(true)});
 it('preserves the PDF dal prices',()=>{expect(filterMenu('Dal','').map(d=>[d.name,d.price])).toEqual([['Dal Fry',171],['Dal Tadka',191],['Dal Kolhapuri',211],['Dal Dhaba',211]])});
 it('keeps the two printed Shevga prices in their respective categories',()=>{expect(filterMenu('All','Kala Masala Shevga').map(d=>d.price)).toEqual([321,311])});
 it('searches names without case or surrounding space',()=>{expect(filterMenu('All','  MISAL PAV  ')).toEqual([expect.objectContaining({name:'Misal Pav',price:221})])});
 it('combines category and search without leaking other categories',()=>{expect(filterMenu('Dal','Paneer')).toHaveLength(0);expect(filterMenu('Tandoor and Kabab','Paneer').map(d=>d.name)).toEqual(['Paneer Tikka','Haryali Paneer Tikka','Paneer Malai Tikka','Garlic Paneer Tikka'])});
});
