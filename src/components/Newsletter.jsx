import { motion } from "framer-motion";
import GlassCard from "./GlassCard";

export default function Newsletter() {
  return (
    <section className="mt-20">
      <GlassCard
        hover={false}
        className="rounded-3xl p-8 md:p-12 text-center overflow-hidden relative"
      >
        <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-fuchsia-500/20 blur-[120px]" />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative z-10"
        >
          <span className="text-cyan-300 uppercase tracking-[3px] text-sm">
            Newsletter
          </span>

          <h2 className="font-[Sora] text-3xl md:text-5xl font-bold mt-4">
            Stay In The Loop
          </h2>

          <p className="text-white/60 max-w-2xl mx-auto mt-4">
            Subscribe to receive updates about new arrivals,
            exclusive discounts and limited edition collections.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="
                flex-1
                px-5
                py-4
                rounded-2xl
                bg-white/5
                border
                border-white/10
                outline-none
                focus:border-cyan-400
                transition
              "
            />

            <button
              className="
                px-8
                py-4
                rounded-2xl
                bg-orange-400
                hover:bg-orange-300
                text-black
                font-semibold
                transition
              "
            >
              Subscribe
            </button>
          </div>
        </motion.div>
      </GlassCard>
    </section>
  );
}