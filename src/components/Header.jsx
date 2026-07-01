import { AnimatePresence, motion } from "framer-motion";
import { FaSearch, FaShoppingCart, FaUser, FaBars } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
import GlassCard from "./GlassCard";

export default function Header({
  cartCount,
  searchTerm,
  setSearchTerm,
}) {  return (
    <GlassCard hover={false} className="rounded-2xl flex items-center gap-3 px-4 py-3 max-w-7xl mx-auto">
      <button className="md:hidden p-2">
        <FaBars size={18} />
      </button>

      <Link to="/" className="font-[Sora] text-xl font-bold tracking-tight whitespace-nowrap">
        mart<span className="text-cyan-300">ix</span>
      </Link>

      <div className="flex-1 flex items-center bg-white/10 border border-white/20 rounded-xl px-3 py-2 mx-2">
        <FaSearch size={15} className="text-white/60" />
        <input
  type="text"
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  placeholder="Search products..."
  className="bg-transparent outline-none px-2 text-sm w-full placeholder:text-white/50"
/>
      </div>

      <Link
  to="/create-account"
  className="hidden sm:flex items-center gap-1 text-sm px-3 py-2 rounded-xl hover:bg-white/10 transition"
>
  <FaUser size={15} />
  Account
</Link>
      <div className="flex items-center gap-3">

<Link
  to="/wishlist"
  className="p-2 rounded-xl hover:bg-white/10 transition"
>
  <FaHeart size={18} />
</Link>

<Link
  to="/cart"
  className="relative p-2 rounded-xl hover:bg-white/10 transition"
>
  <FaShoppingCart size={18} />

  <AnimatePresence>
    {cartCount > 0 && (
      <motion.span
        key={cartCount}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 15 }}
        className="absolute -top-1 -right-1 bg-orange-400 text-[10px] font-bold text-black rounded-full w-5 h-5 flex items-center justify-center"
      >
        {cartCount}
      </motion.span>
    )}
  </AnimatePresence>
</Link>

</div>
    </GlassCard>
  );
}