import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import GlassCard from "./GlassCard";
import { Link } from "react-router-dom";

export default function FlashSale() {
  const [timeLeft, setTimeLeft] = useState(7200);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) =>
        prev > 0 ? prev - 1 : 0
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hours = String(
    Math.floor(timeLeft / 3600)
  ).padStart(2, "0");

  const minutes = String(
    Math.floor((timeLeft % 3600) / 60)
  ).padStart(2, "0");

  const seconds = String(
    timeLeft % 60
  ).padStart(2, "0");

  const deals = [
    {
      id: 1,
      name: "Nike Air Max",
      discount: "40% OFF",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    },
    {
      id: 2,
      name: "iPhone 15",
      discount: "25% OFF",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80",
    },
    {
      id: 3,
      name: "Sony Headphones",
      discount: "50% OFF",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
    },
  ];

  return (
    <section className="mt-16">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-[Sora] text-2xl font-bold">
          🔥 Flash Sale
        </h2>

        <div className="bg-red-500/20 border border-red-400/30 px-4 py-2 rounded-xl">
          {hours}:{minutes}:{seconds}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {deals.map((deal, index) => (
          <motion.div
            key={deal.name}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.15,
            }}
            viewport={{ once: true }}
          >
            <GlassCard className="rounded-3xl p-6">
            <div className="h-48 overflow-hidden rounded-2xl mb-4">
  <img
    src={deal.image}
    alt={deal.name}
    className="w-full h-full object-cover hover:scale-105 transition duration-300"
  />
</div>
              <h3 className="font-semibold text-lg">
                {deal.name}
              </h3>

              <p className="text-orange-400 font-bold mt-2">
                {deal.discount}
              </p>

              <Link to={`/flash-sale/${deal.id}`}>
  <button
    className="mt-4 w-full bg-orange-400 hover:bg-orange-300 text-black px-4 py-2 rounded-xl transition"
  >
    Grab Deal
  </button>
</Link>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}