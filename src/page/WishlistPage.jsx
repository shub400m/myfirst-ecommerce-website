import { useWishlist } from "../context/WishlistContext";
import { Link } from "react-router-dom";

export default function WishlistPage() {
  const { wishlistItems, removeFromWishlist } = useWishlist();

  return (
    <div className="min-h-screen bg-[#0b0a1f] text-white p-8">
      <h1 className="text-4xl font-bold mb-8">
        ❤️ My Wishlist
      </h1>

      {wishlistItems.length === 0 ? (
        <h2 className="text-xl text-gray-400">
          Your wishlist is empty
        </h2>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {wishlistItems.map((item) => (
            <div
              key={item.id}
              className="bg-white/10 rounded-xl p-4"
            >
              <Link to={`/product/${item.id}`}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-48 w-full object-cover rounded-lg"
                />

                <h2 className="mt-3 font-semibold">
                  {item.name}
                </h2>

                <p className="text-cyan-300 mt-1">
                  ₹{item.price}
                </p>
              </Link>

              <button
                onClick={() => removeFromWishlist(item.id)}
                className="mt-4 w-full bg-red-500 hover:bg-red-600 py-2 rounded-lg"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}