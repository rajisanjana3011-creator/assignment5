function Cart({ cart }) {
  return (
    <div className="mt-8 bg-white p-4 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-3">🛒 Cart</h2>

      {cart.length === 0 ? (
        <p className="text-gray-500">No items in cart</p>
      ) : (
        cart.map(item => (
          <div
            key={item.id}
            className="flex justify-between border-b py-2"
          >
            <span>{item.name}</span>
            <span>x{item.count}</span>
          </div>
        ))
      )}
    </div>
  );
}

export default Cart;