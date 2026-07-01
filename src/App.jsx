import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import AnimatedRoutes from "./AnimatedRoutes";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";

export default function App() {
  return (
    <WishlistProvider>
    <CartProvider>
      <BrowserRouter>
        <Toaster position="top-right" />

        <AnimatedRoutes />
      </BrowserRouter>
    </CartProvider>
    </WishlistProvider>
  );
}