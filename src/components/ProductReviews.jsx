import { FaStar } from "react-icons/fa";
import GlassCard from "./GlassCard";

const reviews = [
  {
    id: 1,
    name: "Rahul Sharma",
    rating: 5,
    review: "Amazing product quality. Delivery was very fast and packaging was premium.",
  },
  {
    id: 2,
    name: "Priya Das",
    rating: 4,
    review: "Value for money. Looks exactly like the product images.",
  },
  {
    id: 3,
    name: "Amit Roy",
    rating: 5,
    review: "Highly recommended. Build quality feels premium.",
  },
];

export default function ProductReviews() {
  return (
    <section className="mt-20">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-[Sora] text-2xl font-bold">
          Customer Reviews
        </h2>

        <div className="flex items-center gap-2 text-amber-400">
          <FaStar />
          <span className="font-semibold">4.8 / 5</span>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {reviews.map((review) => (
          <GlassCard
            key={review.id}
            className="rounded-3xl p-5"
          >
            <div className="flex items-center gap-1 text-amber-400 mb-3">
              {[...Array(review.rating)].map((_, index) => (
                <FaStar key={index} />
              ))}
            </div>

            <p className="text-white/70 text-sm leading-relaxed mb-4">
              {review.review}
            </p>

            <h4 className="font-semibold">
              {review.name}
            </h4>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}