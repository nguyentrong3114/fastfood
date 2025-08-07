import { Food } from "@/types/Food";
import Image from "next/image";

export function BestSeller({ data }: { data: Food[] }) {
  if (data.length === 0) {
    return (
      <div className="text-center py-16">
        <h2 className="text-3xl font-bold mb-4">Không có món ăn nào bán chạy</h2>
        <p>Hãy thêm món ăn vào danh sách bán chạy để hiển thị ở đây.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {data.map((food) => (
        <div key={food.id} className="rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="relative h-48">
            <Image 
              src={food.image} 
              alt={food.name} 
              fill
              className="object-cover"
            />
          </div>
          <div className="p-4">
            <h3 className="text-xl font-semibold">{food.name}</h3>
            <p className="mt-2">{food.description}</p>
            <div className="flex justify-between items-center mt-4">
              <span className="text-green-600 font-bold">${food.price.toFixed(2)}</span>
              {food.discount && (
                <span className="text-red-500 line-through">
                  ${(food.price + food.discount).toFixed(2)}
                </span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
