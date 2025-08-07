import { type Category } from "@/types/Category";
import Image from "next/image";
import Link from "next/link";

export function Category({ category }: { category: Category[] }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {category.map((item) => (
                <Link
                    key={item.id}
                    href={`/categories/${item.type}`}
                    className="rounded-lg overflow-hidden shadow relative block"
                >
                    <div className="relative w-full h-64">
                        <Image
                            fill
                            src={item.image ?? "/placeholder.png"}
                            alt={item.name}
                            className="object-cover"
                        />
                    </div>
                    <div className="p-4">
                        <h2 className="text-xl font-bold mb-2 text-green-700">{item.name}</h2>
                        <p className="text-gray-600 text-sm line-clamp-2">{item.description}</p>
                    </div>
                </Link>
            ))}
        </div>
    );
}
