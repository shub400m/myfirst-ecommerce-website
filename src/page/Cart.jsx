import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import GlassCard from "../components/GlassCard";

export default function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQty,
    decreaseQty,
  } = useCart();

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#0b0a1f] text-white flex flex-col items-center justify-center">
        <h2 className="text-3xl font-bold mb-4">
          Your Cart is Empty 🛒
        </h2>

        <Link
          to="/"
          className="bg-orange-400 text-[#0b0a1f] px-6 py-3 rounded-xl font-semibold"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0a1f] text-white px-4 sm:px-8 py-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">
          Shopping Cart
        </h1>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <GlassCard
                key={item.id}
                className="p-4 rounded-3xl"
              >
                <div className="flex gap-4 items-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-28 h-28 object-cover rounded-xl"
                  />

                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">
                      {item.name}
                    </h3>

                    <p className="text-white/60 text-sm">
                      {item.category}
                    </p>

                    <p className="text-orange-400 font-bold mt-2">
                      ₹{item.price.toLocaleString()}
                    </p>

                    <div className="flex items-center gap-3 mt-3">
                      <button
                        onClick={() => decreaseQty(item.id)}
                        className="w-8 h-8 rounded-lg bg-white/10"
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => increaseQty(item.id)}
                        className="w-8 h-8 rounded-lg bg-white/10"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-400 hover:text-red-300"
                  >
                    Remove
                  </button>
                </div>
              </GlassCard>
            ))}
          </div>

          <GlassCard className="p-6 rounded-3xl h-fit">
            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between mb-3">
              <span>Subtotal</span>
              <span>₹{subtotal.toLocaleString()}</span>
            </div>

            <div className="flex justify-between mb-3">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <hr className="border-white/10 my-4" />

            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span>₹{subtotal.toLocaleString()}</span>
            </div>

            <button className="w-full mt-6 bg-orange-400 hover:bg-orange-300 text-[#0b0a1f] font-semibold py-3 rounded-xl">
              Proceed to Checkout
            </button>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}