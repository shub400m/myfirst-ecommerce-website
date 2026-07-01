import { motion } from "framer-motion";
import GlassCard from "./GlassCard";

const collections = [
  {
    id: 1,
    title: "Men Collection",
    price: "Starting ₹1499",
    products: "32 Products",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200",
  },
  {
    id: 2,
    title: "Women Collection",
    price: "Starting ₹1999",
    products: "28 Products",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=1200",
  },
  {
    id: 3,
    title: "Streetwear",
    price: "Starting ₹1299",
    products: "45 Products",
    image:
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=1200",
  },
  {
    id: 4,
    title: "Luxury Edition",
    price: "Starting ₹2999",
    products: "18 Products",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1200",
  },
];

export default function Collections() {
  return (
    <section className="mt-20">
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-[Sora] text-3xl font-bold">
          Featured Collections
        </h2>

        <span className="text-cyan-300 text-sm">
          Explore Styles
        </span>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {collections.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.4,
              delay: index * 0.1,
            }}
            whileHover={{
              y: -8,
            }}
            className="group"
          >
            <GlassCard className="relative h-[320px] rounded-3xl overflow-hidden p-0">

              <img
                src={item.image}
                alt={item.title}
                className="
                  absolute
                  inset-0
                  w-full
                  h-full
                  object-cover
                  transition-transform
                  duration-700
                  group-hover:scale-110
                "
              />

              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-black/90
                  via-black/20
                  to-transparent
                "
              />

              <div className="absolute bottom-5 left-5 right-5">
                <h3 className="font-[Sora] text-xl font-bold">
                  {item.title}
                </h3>

                <div
                  className="
                    overflow-hidden
                  "
                >
                  <div
                    className="
                      translate-y-20
                      opacity-0
                      group-hover:translate-y-0
                      group-hover:opacity-100
                      transition-all
                      duration-500
                    "
                  >
                    <p className="text-cyan-300 mt-2">
                      {item.price}
                    </p>

                    <p className="text-white/70 text-sm">
                      {item.products}
                    </p>

                    <button
                      className="
                        mt-4
                        px-4
                        py-2
                        rounded-xl
                        bg-white/10
                        border
                        border-white/20
                        backdrop-blur-md
                        hover:bg-white/20
                        transition
                      "
                    >
                      Explore →
                    </button>
                  </div>
                </div>
              </div>

            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}