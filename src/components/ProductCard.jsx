import { motion } from "framer-motion";
import { FaStar, FaHeart } from "react-icons/fa";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import GlassCard from "./GlassCard";
import { useWishlist } from "../context/WishlistContext";

export default function ProductCard({ product, onAddToCart }) {
  const {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
  } = useWishlist();

  const discount = Math.round(
    ((product.mrp - product.price) / product.mrp) * 100
  );

  const handleAdd = (e) => {
    e.preventDefault();

    onAddToCart();

    toast.success(`${product.name} added to cart`, {
      style: {
        background: "rgba(20,18,40,0.9)",
        color: "#fff",
        border: "1px solid rgba(255,255,255,0.15)",
      },
      iconTheme: {
        primary: "#fb923c",
        secondary: "#0b0a1f",
      },
    });
  };

  const handleWishlist = (e) => {
    e.preventDefault();

    const exists = wishlistItems.some(
      (item) => item.id === product.id
    );

    if (exists) {
      removeFromWishlist(product.id);

      toast("Removed from Wishlist", {
        icon: "💔",
      });
    } else {
      addToWishlist(product);

      toast("Added to Wishlist", {
        icon: "❤️",
      });
    }
  };

  const isWishlisted = wishlistItems.some(
    (item) => item.id === product.id
  );

  return (
    <Link to={`/product/${product.id}`}>
      <GlassCard className="rounded-2xl p-4 flex flex-col hover:bg-white/15 transition relative h-full">

        {/* Wishlist Button */}
        <motion.button
          whileTap={{ scale: 0.8 }}
          onClick={handleWishlist}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/10 hover:bg-white/20 transition z-10"
        >
          <FaHeart
            size={15}
            className={isWishlisted ? "text-red-500" : "text-white"}
          />
        </motion.button>

        {/* Product Image */}
        <div className="h-48 overflow-hidden rounded-xl mb-3">
          <motion.img
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.3 }}
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Category */}
        <span className="text-[11px] text-white/50 mb-1">
          {product.category}
        </span>

        {/* Product Name */}
        <h4 className="text-sm font-medium leading-snug mb-2 line-clamp-2">
          {product.name}
        </h4>

        {/* Rating */}
        <div className="flex items-center gap-1 text-xs text-amber-300 mb-2">
          <FaStar size={11} />
          {product.rating}
          <span className="text-white/40">
            ({product.reviews})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-3">
          <span className="font-[Sora] font-bold text-base">
            ₹{product.price.toLocaleString()}
          </span>

          <span className="text-xs text-white/40 line-through">
            ₹{product.mrp.toLocaleString()}
          </span>

          <span className="text-xs text-emerald-300 font-medium">
            {discount}% OFF
          </span>
        </div>

        {/* Add To Cart */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleAdd}
          className="mt-auto bg-white/10 hover:bg-orange-400 hover:text-[#0b0a1f] border border-white/20 text-sm font-medium py-2 rounded-xl transition"
        >
          Add to Cart
        </motion.button>

      </GlassCard>
    </Link>
  );
}

