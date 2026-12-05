import veg from "@/assets/veg.jpg.asset.json";
import fruit from "@/assets/fruit.jpg.asset.json";
import potato from "@/assets/potato.jpg.asset.json";
import grocery from "@/assets/grocery.jpg.asset.json";

export type CategorySlug = "vegetables" | "fruits" | "potatoes" | "household";
export const categories: { slug: CategorySlug; name: string; desc: string; image: string }[] = [
  { slug: "vegetables", name: "Vegetables", desc: "Farm-fresh greens and veggies, picked daily.", image: veg.url },
  { slug: "fruits", name: "Fruits", desc: "Sweet, juicy seasonal fruit.", image: fruit.url },
  { slug: "potatoes", name: "Potatoes", desc: "Quality potatoes by the kg or bag.", image: potato.url },
  { slug: "household", name: "Household Groceries", desc: "Flour, oil, sugar and pantry essentials.", image: grocery.url },
];

export type Product = {
  id: string; name: string; category: CategorySlug; price: number; wholesale?: number;
  unit: string; stock: number; featured?: boolean; popularity: number; oldPrice?: number;
};
export const products: Product[] = [
  { id: "tomatoes", name: "Fresh Tomatoes", category: "vegetables", price: 120, unit: "kg", stock: 80, featured: true, popularity: 95 },
  { id: "sukuma", name: "Sukuma Wiki", category: "vegetables", price: 30, unit: "bunch", stock: 120, featured: true, popularity: 90 },
  { id: "cabbage", name: "Cabbage", category: "vegetables", price: 60, unit: "piece", stock: 40, popularity: 70 },
  { id: "carrots", name: "Carrots", category: "vegetables", price: 100, unit: "kg", stock: 0, popularity: 60 },
  { id: "onions", name: "Red Onions", category: "vegetables", price: 140, oldPrice: 160, unit: "kg", stock: 60, popularity: 85 },
  { id: "bananas", name: "Ripe Bananas", category: "fruits", price: 15, unit: "piece", stock: 200, featured: true, popularity: 88 },
  { id: "mangoes", name: "Apple Mangoes", category: "fruits", price: 50, unit: "piece", stock: 90, popularity: 80 },
  { id: "oranges", name: "Oranges", category: "fruits", price: 180, oldPrice: 200, unit: "kg", stock: 35, popularity: 65 },
  { id: "pineapple", name: "Pineapple", category: "fruits", price: 150, unit: "piece", stock: 25, popularity: 55 },
  { id: "potatoes-kg", name: "Shangi Potatoes", category: "potatoes", price: 90, unit: "kg", stock: 300, featured: true, popularity: 92 },
  { id: "potatoes-bag", name: "Potatoes 50kg Bag", category: "potatoes", price: 3800, wholesale: 3500, unit: "bag", stock: 20, popularity: 75 },
  { id: "flour", name: "Maize Flour 2kg", category: "household", price: 210, unit: "packet", stock: 70, featured: true, popularity: 89 },
  { id: "oil", name: "Cooking Oil 1L", category: "household", price: 340, oldPrice: 380, unit: "litre", stock: 50, popularity: 78 },
  { id: "sugar", name: "Sugar 1kg", category: "household", price: 190, unit: "packet", stock: 0, popularity: 72 },
];
export const productImage = (p: Product) => categories.find((c) => c.slug === p.category)?.image ?? veg.url;
export const categoryName = (s: string) => categories.find((c) => c.slug === s)?.name ?? s;
