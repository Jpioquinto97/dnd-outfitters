import { Item } from "../data/items";

type Props = {
  item: Item;
  onAdd: (item: Item) => void;
};

export default function ProductCard({ item, onAdd }: Props) {
  return (
    <div className="bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-700">
      <h3 className="text-lg font-bold text-yellow-400">{item.name}</h3>
      <span className={`px-2 py-1 text-xs rounded bg-rarity-${item.rarity}`}>
        {item.rarity.toUpperCase()}
      </span>
      <p className="text-gray-300 mt-2">{item.price} gp</p>
      <p className="text-xs text-gray-400">Allowed: {item.classes.join(", ")}</p>
      <button
        disabled={!item.inStock}
        onClick={() => onAdd(item)}
        className="mt-3 px-4 py-2 bg-yellow-600 text-black rounded disabled:bg-gray-600"
      >
        {item.inStock ? "Add to Cart" : "Out of Stock"}
      </button>
    </div>
  );
}
