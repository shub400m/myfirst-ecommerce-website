import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaStar, FaArrowLeft, FaTruck } from "react-icons/fa";
import GlassCard from "../components/GlassCard";
import { products } from "../data/Products";
import RelatedProducts from "../components/RelatedProducts";
import ProductReviews from "../components/ProductReviews";

export default function ProductDetail() {
  const { id } = useParams();

  const product = products.find(
    (p) => p.id === Number(id)
  );

  if (!product) {
    return (
      <div className="min-h-screen bg-[#0b0a1f] text-white flex items-center justify-center">
        Product Not Found
      </div>
    );
  }

  const discount = Math.round(
    ((product.mrp - product.price) / product.mrp) * 100
  );

  return (
    <div className="min-h-screen bg-[#0b0a1f] text-white px-4 sm:px-8 py-8">

      <div className="max-w-7xl mx-auto">

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-cyan-300 mb-8 hover:text-cyan-200"
        >
          <FaArrowLeft />
          Back to Shopping
        </Link>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Product Image */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <GlassCard className="rounded-3xl overflow-hidden">

              <img
                src={product.image}
                alt={product.name}
                className="w-full h-[500px] object-cover"
              />

            </GlassCard>
          </motion.div>

          {/* Product Info */}

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
          >

            <span className="text-cyan-300 text-sm">
              {product.category}
            </span>

            <h1 className="font-[Sora] text-4xl font-bold mt-3">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mt-4">
              <FaStar className="text-yellow-400" />
              <span>{product.rating}</span>

              <span className="text-white/50">
                ({product.reviews} Reviews)
              </span>
            </div>

            <div className="mt-6 flex items-center gap-4">

              <span className="text-4xl font-bold">
                ₹{product.price.toLocaleString()}
              </span>

              <span className="text-white/40 line-through">
                ₹{product.mrp.toLocaleString()}
              </span>

              <span className="text-green-400 font-semibold">
                {discount}% OFF
              </span>

            </div>

            <p className="mt-6 text-white/70 leading-relaxed">
              Premium quality product designed for modern users.
              High performance, stylish look and reliable build quality.
              Fast delivery and secure payment available.
            </p>

            <GlassCard className="rounded-2xl p-4 mt-6">
              <div className="flex items-center gap-3">
                <FaTruck className="text-cyan-300" />

                <div>
                  <p className="font-semibold">
                    Free Delivery
                  </p>

                  <p className="text-sm text-white/60">
                    Delivery within 2-4 business days
                  </p>
                </div>
              </div>
            </GlassCard>

            <div className="flex gap-4 mt-8">

              <button
                className="
                  flex-1
                  bg-orange-400
                  hover:bg-orange-300
                  text-[#0b0a1f]
                  font-semibold
                  py-4
                  rounded-2xl
                  transition
                "
              >
                Add To Cart
              </button>

              <button
                className="
                  flex-1
                  border
                  border-white/20
                  hover:bg-white/10
                  py-4
                  rounded-2xl
                  transition
                "
              >
                Buy Now
              </button>

            </div>

          </motion.div>

        </div>

      </div>
      <RelatedProducts />
      <ProductReviews />

    </div>
  );
}