import Cart from "./page/Cart";
import { useLocation, Routes, Route } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Homepage from "./page/HomePage";
import ProductDetail from "./page/ProductDetail";
import WishlistPage from "./page/WishlistPage";
import CategoryPage from "./page/CategoryPage";
import FlashSalePage from "./page/FlashSalePage";
import CreateAccount from "./page/CreateAccount";
const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

export default function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>

        <Route
          path="/"
          element={
            <motion.div
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.25 }}
            >
              <Homepage />
            </motion.div>
          }
        />


        <Route
          path="/product/:id"
          element={
            <motion.div
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.25 }}
            >
              <ProductDetail />
            </motion.div>
          }
        />
        <Route
  path="/wishlist"
  element={
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.25 }}
    >
      <WishlistPage />
    </motion.div>
  }
/>
        <Route
  path="/cart"
  element={
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.25 }}
    >
      <Cart />
    </motion.div>
  }
/>
<Route
  path="/category/:categoryName"
  element={
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.25 }}
    >
      <CategoryPage />
    </motion.div>
  }
/>

<Route
  path="/flash-sale"
  element={
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.25 }}
    >
      <FlashSalePage />
    </motion.div>
  }
/>
<Route
  path="/create-account"
  element={
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.25 }}
    >
      <CreateAccount />
    </motion.div>
  }
/>
      </Routes>
    </AnimatePresence>
  );
}