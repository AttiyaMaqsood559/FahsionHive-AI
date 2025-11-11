import React from "react";

const CartDrawer = ({
  open,
  items = [],
  onClose = () => {},
  removeItem = () => {},
}) => {
  return (
    <div
      className={`fixed top-0 right-0 h-full w-full md:w-96 bg-white shadow-2xl z-50 transform transition ${
        open ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-lg">Your Cart</h3>
          <button onClick={onClose}>Close</button>
        </div>

        <div className="mt-4 space-y-4">
          {items.length === 0 && (
            <div className="text-gray-500">No items in cart</div>
          )}

          {items.map((it, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <img
                src={it.image}
                alt={it.name}
                className="w-16 h-16 object-cover rounded"
              />
              <div className="flex-1">
                <div className="font-semibold">{it.name}</div>
                <div className="text-sm text-gray-500">Rs {it.price}</div>
              </div>
              <button onClick={() => removeItem(idx)} className="text-red-500">
                Remove
              </button>
            </div>
          ))}
        </div>

        {items.length > 0 && (
          <div className="mt-6">
            <div className="flex items-center justify-between font-bold">
              Total <div>Rs {items.reduce((a, b) => a + b.price, 0)}</div>
            </div>
            <button className="w-full mt-4 py-3 rounded bg-pink-600 text-white">
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
