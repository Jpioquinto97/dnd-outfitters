import { useState } from "react";
import { items, Item } from "./data/items";
import ProductCard from "./components/ProductCard";
import CartDrawer from "./components/CartDrawer";
import CharacterFilter from "./components/CharacterFilter";

export default function App() {
  const [cart, setCart] = useState<Item[]>([]);
  const [filter, setFilter] = useState("All");

  const filteredItems = filter === "All"
    ? items
    : items.filter(i => i.classes.includes(filter));

  const addToCart = (item: Item) => {
    setCart(prev => [...prev, item]);
  };

  return (
    <div className="bg-black min-h-screen text-gray-100">
      <div className="flex flex-col items-center py-6">
        {/* Animated Dice SVG */}
        <svg className="w-16 h-16 text-yellow-400 animate-spin-slow drop-shadow-[0_0_8px_gold]"
             xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L2 7l10 15 10-15-10-5z" />
        </svg>
        <h1 className="text-3xl font-bold text-yellow-400 mt-4">⚔️ D&D Outfitters ⚔️</h1>
      </div>

      <div className="mt-8 px-4">
        <CharacterFilter selected={filter} onSelect={setFilter} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4 mt-8">
        {filteredItems.map(item => (
          <ProductCard key={item.id} item={item} onAdd={addToCart} />
        ))}
      </div>

      <div className="p-4">
        <CartDrawer cart={cart} />
      </div>
    </div>
  );
}
