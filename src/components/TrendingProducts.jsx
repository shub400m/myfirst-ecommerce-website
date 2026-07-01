import { motion } from "framer-motion";
import ProductCard from "./ProductCard";

export default function TrendingProducts({
  products,
  onAddToCart,
}) {
  return (
    <section className="max-w-7xl mx-auto px-4 mt-16">
      
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-[Sora] text-3xl font-bold">
          🔥 Trending Products
        </h2>

        <button className="text-cyan-300 hover:text-cyan-200 transition">
          View All
        </button>
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {products.slice(0, 8).map((product) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.4,
            }}
          >
            <ProductCard
              product={product}
              onAddToCart={onAddToCart}
            />
          </motion.div>
        ))}
      </motion.div>

    </section>
  );
}