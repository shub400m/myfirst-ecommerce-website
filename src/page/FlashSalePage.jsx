
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function FlashSalePage() {
  const { id } = useParams();

  const deals = [
    {
      id: 1,
      name: "Nike Air Max",
      discount: "40% OFF",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000&q=80",
    },
    {
      id: 2,
      name: "iPhone 15",
      discount: "25% OFF",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1000&q=80",
    },
    {
      id: 3,
      name: "Sony Headphones",
      discount: "50% OFF",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000&q=80",
    },
  ];

  const deal = deals.find((item) => item.id === Number(id));

  const [time, setTime] = useState({
    hours: 2,
    minutes: 30,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prev) => {
        let { hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        }

        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!deal) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Deal Not Found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0a1f] text-white px-8 py-10">

      <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-3xl p-8 text-center mb-10">
        <h1 className="text-5xl font-bold">🔥 FLASH SALE</h1>

        <p className="mt-3 text-lg">
          {deal.discount}
        </p>

        <div className="mt-6 text-3xl font-bold">
          {String(time.hours).padStart(2, "0")} :
          {String(time.minutes).padStart(2, "0")} :
          {String(time.seconds).padStart(2, "0")}
        </div>
      </div>

      <div className="max-w-5xl mx-auto bg-white/10 rounded-3xl p-8">

        <img
          src={deal.image}
          alt={deal.name}
          className="w-full h-[450px] object-cover rounded-3xl"
        />

        <h2 className="text-4xl font-bold mt-8">
          {deal.name}
        </h2>

        <p className="text-2xl text-orange-400 mt-3">
          {deal.discount}
        </p>

        <button className="mt-8 bg-orange-500 hover:bg-orange-400 text-black px-8 py-3 rounded-xl">
          Buy Now
        </button>

      </div>
    </div>
  );
}

