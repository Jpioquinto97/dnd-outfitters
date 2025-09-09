import { Item } from "../data/items";

type Props = {
  cart: Item[];
};

export default function CartDrawer({ cart }: Props) {
  const total = cart.reduce((sum, i) => sum + i.price, 0);

  return (
    <div className="mt-6 bg-gray-800 p-4 rounded-xl border border-gray-700">
      <h2 className="text-xl font-bold text-yellow-400">🧺 Your Inventory</h2>
      {cart.length === 0 ? (
        <p className="text-gray-400">Empty</p>
      ) : (
        <>
          <ul className="list-disc pl-6 mt-2">
            {cart.map((i, idx) => (
              <li key={idx}>{i.name} ({i.price} gp)</li>
            ))}
          </ul>
          <p className="font-bold mt-2">Total: {total} gp</p>
        </>
      )}
    </div>
  );
}
