export interface Bake {
  id: string
  name: string
  price: number
}

interface Category {
  id: string
  name: string
  detail: string
  icon: string
  items: Bake[]
}

export const categories: Category[] = [
  { id: 'birthday', name: 'Birthday Cakes', detail: '6-inch cakes · serves 6–8', icon: 'cake', items: [
    { id: 'strawberry', name: 'Strawberry Vanilla', price: 52 },
    { id: 'chocolate', name: 'Chocolate Fudge', price: 54 },
    { id: 'vanilla', name: 'Vanilla Sprinkle', price: 48 },
  ] },
  { id: 'specialty', name: 'Specialty Cakes', detail: '6-inch cakes · serves 6–8', icon: 'cake', items: [
    { id: 'pandan', name: 'Pandan Chiffon', price: 56 },
    { id: 'durian', name: 'Durian Cream', price: 65 },
    { id: 'ube', name: 'Ube Coconut', price: 58 },
  ] },
  { id: 'puffs', name: 'Cream Puffs', detail: 'Box of 6', icon: 'puff', items: [
    { id: 'custard', name: 'Vanilla Bean Custard', price: 24 },
    { id: 'matcha', name: 'Matcha Cream', price: 27 },
    { id: 'pandan-puff', name: 'Pandan Cream', price: 26 },
  ] },
  { id: 'cookies', name: 'Cookies', detail: 'Box of 6', icon: 'puff', items: [
    { id: 'chip', name: 'Brown Butter Chocolate Chip', price: 18 },
    { id: 'sesame', name: 'Black Sesame Shortbread', price: 18 },
    { id: 'oat', name: 'Oatmeal Raisin', price: 16 },
  ] },
  { id: 'bread', name: 'Bread', detail: 'One whole loaf', icon: 'bread', items: [
    { id: 'milk', name: 'Japanese Milk Bread', price: 12 },
    { id: 'brioche', name: 'Honey Brioche', price: 14 },
    { id: 'coconut', name: 'Coconut Pull-Apart Bread', price: 15 },
  ] },
]
