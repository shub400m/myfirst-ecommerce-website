import { products } from "../data/Products";
import ProductCard from "./ProductCard";

export default function RelatedProducts() {
  const related = products.slice(0, 4);

  return (
    <section className="mt-20">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-[Sora] text-2xl font-bold text-white">
          You May Also Like
        </h2>

        <span className="text-cyan-300 text-sm">
          Similar Products
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {related.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={() => {}}
          />
        ))}
      </div>
    </section>
  );
}