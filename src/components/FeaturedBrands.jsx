import { motion } from "framer-motion";
import GlassCard from "./GlassCard";
import { brands } from "../data/brands";

export default function FeaturedBrands() {
  const allBrands = [...brands, ...brands];

  return (
    <section className="mt-16">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-[Sora] text-2xl font-bold">
          Featured Brands
        </h2>

        <span className="text-cyan-300 text-sm">
          Premium Collections
        </span>
      </div>

      <div className="overflow-hidden">
        <motion.div
          className="flex gap-5 w-max"
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {allBrands.map((brand, index) => (
            <motion.div
              key={`${brand.id}-${index}`}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="min-w-[340px]"
            >
              <GlassCard className="rounded-3xl overflow-hidden h-full">
                <div className="relative">
                  <img
                    src={brand.image}
                    alt={brand.name}
                    className="w-full h-56 object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                </div>

                <div className="p-5">
                  <h3 className="font-[Sora] text-xl font-semibold">
                    {brand.name}
                  </h3>

                  <p className="text-white/60 mt-2">
                    {brand.products}
                  </p>

                  <button
                    className="
                      mt-4
                      px-4
                      py-2
                      rounded-xl
                      bg-white/10
                      border
                      border-white/10
                      hover:bg-white/20
                      transition
                    "
                  >
                    Explore Collection
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}