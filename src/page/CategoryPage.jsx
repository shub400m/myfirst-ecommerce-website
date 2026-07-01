import { useParams } from "react-router-dom";

export default function CategoryPage() {
  const { categoryName } = useParams();

  return (
    <div className="min-h-screen bg-[#0b0a1f] text-white flex items-center justify-center">
      <h1 className="text-5xl font-bold">
        {categoryName}
      </h1>
    </div>
  );
}