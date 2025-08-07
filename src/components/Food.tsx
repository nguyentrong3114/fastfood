import { Food } from "@/types/Food";
import Image from "next/image";
import placeholder from "../../public/img/placeholder/placeholder.webp";

export function FoodItem({ food }: { food?: Food }) {
  return (
    <div className="w-80 h-[28rem] flex flex-col rounded-lg shadow-md p-4">
      {/* Ảnh */}
      <div className="relative w-full h-48">
        <Image
          src={food?.image || placeholder}
          alt={food?.name || "Food Image"}
          fill
          className="object-cover hover:scale-105 rounded-t-lg duration-300"
          priority
        />
      </div>

      {/* Nội dung */}
      <div className="flex flex-col flex-grow mt-4">
        <div className="text-xl font-semibold mb-1 line-clamp-1">
          {food?.name}
        </div>
        <p>{food?.cookTime}</p>
        <p className="text-gray-600 text-sm mb-2 line-clamp-3">
          {food?.description}
        </p>

        {/* Giá */}
        <div className="mt-auto flex flex-col items-center">
          <span className="text-green-600 text-2xl font-bold">
            {food?.priceAffterDiscount  } VNĐ
          </span>
          <span className="text-red-500 line-through text-sm">
            {food?.price} VNĐ
          </span>
        </div>

        {/* Nút */}
        <div className="mt-4 w-full">
          <button className="w-full bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">
            Đặt Ngay
          </button>
        </div>
      </div>
    </div>
  );
}
