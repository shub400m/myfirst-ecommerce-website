import { motion } from "framer-motion";
import {
  FaShippingFast,
  FaShieldAlt,
  FaUndo,
  FaGem,
} from "react-icons/fa";
import GlassCard from "./GlassCard";

const features = [
  {
    icon: FaShippingFast,
    title: "Fast Delivery",
    desc: "Get your orders delivered quickly across India.",
  },
  {
    icon: FaShieldAlt,
    title: "Secure Payment",
    desc: "100% secure and trusted payment methods.",
  },
  {
    icon: FaGem,
    title: "Premium Quality",
    desc: "Only high-quality verified products.",
  },
  {
    icon: FaUndo,
    title: "Easy Returns",
    desc: "Hassle-free return and refund process.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="mt-20">
      <h2 className="font-[Sora] text-2xl md:text-3xl font-bold text-center mb-10">
        Why Choose Martix?
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {features.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: index * 0.1,
              }}
            >
              <GlassCard
                className="
                rounded-3xl
                p-6
                text-center
                hover:shadow-[0_0_35px_rgba(34,211,238,0.25)]
                transition-all
                duration-300
              "
              >
                <div className="flex justify-center mb-4">
                  <div
                    className="
                    w-14
                    h-14
                    rounded-2xl
                    bg-cyan-400/20
                    flex
                    items-center
                    justify-center
                  "
                  >
                    <Icon
                      size={24}
                      className="text-cyan-300"
                    />
                  </div>
                </div>

                <h3 className="font-semibold text-lg mb-2">
                  {item.title}
                </h3>

                <p className="text-white/60 text-sm">
                  {item.desc}
                </p>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}