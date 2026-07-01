import {
  FaMobileAlt,
  FaLaptop,
  FaTshirt,
  FaBicycle,
  FaUtensils,
  FaHeadphones,
} from "react-icons/fa";

export const categories = [
  { name: "Mobiles", icon: FaMobileAlt, color: "from-blue-400 to-cyan-300" },
  { name: "Electronics", icon: FaLaptop, color: "from-violet-400 to-purple-300" },
  { name: "Fashion", icon: FaTshirt, color: "from-pink-400 to-rose-300" },
  { name: "Bicycles", icon: FaBicycle, color: "from-emerald-400 to-teal-300" },
  { name: "Food", icon: FaUtensils, color: "from-amber-400 to-orange-300" },
  { name: "Audio", icon: FaHeadphones, color: "from-fuchsia-400 to-pink-300" },
];

export const products = [
  {
    id: 1,
    name: "Galaxy Pulse X12 5G",
    category: "Mobiles",
    price: 24999,
    mrp: 32999,
    rating: 4.3,
    reviews: 2104,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1000&q=80",
  },

  {
    id: 2,
    name: "AeroTrail Hybrid Bicycle",
    category: "Bicycles",
    price: 8499,
    mrp: 12999,
    rating: 4.5,
    reviews: 631,
    image:
      "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=1000&q=80",
  },

  {
    id: 3,
    name: "Urban Drift Denim Jacket",
    category: "Fashion",
    price: 1399,
    mrp: 2599,
    rating: 4.1,
    reviews: 980,
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=1000&q=80",
  },

  {
    id: 4,
    name: "NimbusBook Air 14",
    category: "Electronics",
    price: 54999,
    mrp: 64999,
    rating: 4.6,
    reviews: 1542,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1000&q=80",
  },

  {
    id: 5,
    name: "Organic Harvest Snack Box",
    category: "Food",
    price: 499,
    mrp: 699,
    rating: 4.4,
    reviews: 312,
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1000&q=80",
  },

  {
    id: 6,
    name: "EchoWave Pro Earbuds",
    category: "Audio",
    price: 1999,
    mrp: 3499,
    rating: 4.2,
    reviews: 2890,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000&q=80",
  },

  {
    id: 7,
    name: "QuantumFit Smartwatch",
    category: "Electronics",
    price: 3299,
    mrp: 5999,
    rating: 4.0,
    reviews: 754,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000&q=80",
  },

  {
    id: 8,
    name: "Trailblaze Running Shoes",
    category: "Fashion",
    price: 1799,
    mrp: 2999,
    rating: 4.3,
    reviews: 1203,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000&q=80",
  },
];