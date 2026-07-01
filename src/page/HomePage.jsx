import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaChevronRight } from "react-icons/fa";
import GlassCard from "../components/GlassCard";
import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import { categories, products } from "../data/Products";
import WhyChooseUs from "../components/WhyChooseUs";

import FlashSale from "../components/FlashSale";
import FeaturedBrands from "../components/FeaturedBrands";
import Collections from "../components/Collections";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

const slides = [
  {
    title: "Discover Your",
    highlight: "Summer Style",
    subtitle: "With Us",
    description:
      "Explore premium fashion collections with exciting discounts.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=80",
    badge: "SUMMER SALE",
  },

  {
    title: "Upgrade Your",
    highlight: "Smart Gadgets",
    subtitle: "Today",
    description:
      "Latest mobiles, laptops and accessories at amazing prices.",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900&q=80",
    badge: "ELECTRONICS",
  },

  {
    title: "Run With",
    highlight: "Premium Shoes",
    subtitle: "Collection",
    description:
      "Comfort meets performance with top sports brands.",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=80",
    badge: "SPORTS",
  },

  {
    title: "Experience",
    highlight: "Crystal Sound",
    subtitle: "Anywhere",
    description:
      "Headphones, earbuds and speakers with huge discounts.",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=80",
    badge: "AUDIO",
  },
];



export default function Homepage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [cartCount, setCartCount] = useState(0);

  const [currentSlide, setCurrentSlide] = useState(0);
useEffect(() => {
  const interval = setInterval(() => {
    setCurrentSlide((prev) =>
      prev === slides.length - 1 ? 0 : prev + 1
    );
  }, 4000);

  return () => clearInterval(interval);
}, []);


  const { addToCart, cartItems } = useCart();

  const filtered = products.filter((p) => {
    const matchesCategory =
      activeCategory === "All" ||
      p.category === activeCategory;
  
      const matchesSearch =

      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      
      p.category.toLowerCase().includes(searchTerm.toLowerCase());
  
    return matchesCategory && matchesSearch;
  });

  console.log("Search Term:", searchTerm);
console.log("Filtered Count:", filtered.length);
console.log("Filtered Products:", filtered);
console.log(filtered);
  return (
    <div className="min-h-screen relative overflow-x-hidden text-white font-[Inter]">
      <div className="fixed inset-0 -z-10 bg-[#0b0a1f]">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-fuchsia-600/40 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 -right-20 w-[28rem] h-[28rem] bg-cyan-500/30 rounded-full blur-[130px]" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-indigo-600/40 rounded-full blur-[140px]" />
      </div>

      <header className="sticky top-0 z-50 px-4 sm:px-8 py-3">
      <Header
  cartCount={cartItems.length}
  searchTerm={searchTerm}
  setSearchTerm={setSearchTerm}
/>        <div className="max-w-7xl mx-auto mt-3 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {["All", ...categories.map((c) => c.name)].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm whitespace-nowrap border transition ${
                activeCategory === cat
                  ? "bg-white text-[#0b0a1f] border-white font-semibold"
                  : "bg-white/5 border-white/20 text-white/80 hover:bg-white/15"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 pb-20">
      <motion.section
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
  className="mt-8"
>
<GlassCard
  hover={false}
  className="relative overflow-hidden rounded-[35px] min-h-[620px]"
>
  {/* Background Image */}

  <motion.img
    key={currentSlide}
    src={slides[currentSlide].image}
    alt=""
    initial={{ scale: 1.15, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ duration: 1 }}
    className="absolute inset-0 w-full h-full object-cover"
  />

  {/* Overlay */}

  <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />

  {/* Content */}

  <div className="relative z-20 flex flex-col justify-center h-full px-8 md:px-16 py-20 max-w-2xl">

    <motion.span
      key={slides[currentSlide].badge}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="inline-block w-fit px-5 py-2 rounded-full bg-orange-500 text-sm font-semibold mb-6"
    >
      {slides[currentSlide].badge}
    </motion.span>

    <motion.h1
      key={slides[currentSlide].title}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: .7 }}
      className="text-5xl md:text-7xl font-bold leading-tight"
    >
      {slides[currentSlide].title}

      <br />

      <span className="text-orange-400">
        {slides[currentSlide].highlight}
      </span>

      <br />

      {slides[currentSlide].subtitle}
    </motion.h1>

    <motion.p
      key={slides[currentSlide].description}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: .3 }}
      className="mt-7 text-lg text-white/80 max-w-lg"
    >
      {slides[currentSlide].description}
    </motion.p>

    <div className="flex gap-4 mt-10 flex-wrap">

      <button className="bg-orange-500 hover:bg-orange-400 px-8 py-3 rounded-xl font-semibold transition">
        Shop Now
      </button>

      <button className="border border-white/30 hover:bg-white/10 px-8 py-3 rounded-xl transition">
        Explore
      </button>

    </div>

    {/* Slider Dots */}

    <div className="flex gap-3 mt-12">

      {slides.map((_, index) => (

        <button
          key={index}
          onClick={() => setCurrentSlide(index)}
          className={`rounded-full transition-all duration-300 ${
            currentSlide === index
              ? "w-10 h-3 bg-orange-400"
              : "w-3 h-3 bg-white/40"
          }`}
        />

      ))}

    </div>

  </div>

  {/* Discount Card */}

  <motion.div
    animate={{
      y: [0, -10, 0],
    }}
    transition={{
      repeat: Infinity,
      duration: 3,
    }}
    className="hidden lg:block absolute right-12 bottom-12 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6"
  >

    <h3 className="text-4xl font-bold text-orange-400">
      70%
    </h3>

    <p className="text-white/80">
      Mega Discount
    </p>

    <p className="text-sm text-white/50 mt-2">
      Limited Time Offer
    </p>

  </motion.div>

</GlassCard>


        </motion.section>

        <section className="mt-12">
          <h3 className="font-[Sora] text-lg font-semibold mb-4">Shop by category</h3>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.06 } },
            }}
            className="grid grid-cols-3 sm:grid-cols-6 gap-3"
          >
            {categories.map(({ name, icon: Icon, color }) => (
              <motion.div
                key={name}
                variants={{
                  hidden: { opacity: 0, y: 16, scale: 0.9 },
                  visible: { opacity: 1, y: 0, scale: 1 },
                }}
              >
               <Link to={`/category/${name}`}>
      <GlassCard className="rounded-2xl p-4 flex flex-col items-center gap-2 cursor-pointer hover:bg-white/15 transition">
        <div
          className={`w-11 h-11 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-[#0b0a1f]`}
        >
          <Icon size={18} />
        </div>

        <span className="text-xs text-white/80 text-center">
          {name}
        </span>
      </GlassCard>
    </Link> 
              </motion.div>
            ))}
          </motion.div>
        </section>
        <FlashSale />
        <FeaturedBrands />
        <section className="mt-12">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-[Sora] text-lg font-semibold">
              {activeCategory === "All" ? "Trending right now" : activeCategory}
            </h3>
            <button className="text-sm text-cyan-300 flex items-center gap-1 hover:underline">
              View all <FaChevronRight size={11} />
            </button>
          </div>

          <motion.div
            key={activeCategory}
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.08 } },
            }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            {filtered.map((p) => (
              <motion.div
                key={p.id}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <ProductCard
                  product={p}
                  onAddToCart={() => addToCart(p)}
              
                />
              </motion.div>
            ))}
          </motion.div>
        </section>
        <WhyChooseUs />
        <Collections />
        <Newsletter />
        <Footer />
        
      </main>
      
    </div>
  );
}