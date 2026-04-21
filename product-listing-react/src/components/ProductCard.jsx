function ProductCard({ product, addToCart }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-4 hover:shadow-lg transition">
      
      <img src={product.image} alt={product.name} className="w-full h-50 object-cover rounded-lg"/>
      <h3 className="text-lg font-semibold mt-2">{product.name}</h3>
      <p className="text-gray-500">{product.category}</p>
      <p className="text-yellow-500">⭐ {product.rating}</p>
      <p className="text-blue-600 font-bold mt-1">₹{product.price}</p>
      <button onClick={() => addToCart(product)} className="mt-3 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600">Add to Cart</button>
    </div>
  );
}

export default ProductCard;