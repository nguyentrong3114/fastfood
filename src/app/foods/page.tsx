"use client";

import { useState, useMemo, Suspense } from "react";
import Image from "next/image";
import { Search, Filter, Star, Clock, DollarSign, ChevronLeft, ChevronRight } from "lucide-react";
import dynamic from "next/dynamic";

// Lazy load FoodItem component
const FoodItem = dynamic(() => import("@/components/Food").then(mod => ({ default: mod.FoodItem })), {
  loading: () => <FoodItemSkeleton />,
  ssr: false
});

// Skeleton component for loading state
const FoodItemSkeleton = () => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
    <div className="w-full h-48 bg-gray-300"></div>
    <div className="p-4">
      <div className="h-4 bg-gray-300 rounded mb-2"></div>
      <div className="h-3 bg-gray-300 rounded mb-4 w-3/4"></div>
      <div className="flex justify-between items-center">
        <div className="h-4 bg-gray-300 rounded w-20"></div>
        <div className="h-8 bg-gray-300 rounded w-24"></div>
      </div>
    </div>
  </div>
);

// Skeleton for entire food grid
const FoodGridSkeleton = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
    {Array.from({ length: 8 }, (_, i) => (
      <FoodItemSkeleton key={i} />
    ))}
  </div>
);

// Mock data - bạn có thể thay thế bằng dữ liệu từ API
const categories = [
  { id: "all", name: "Tất cả", count: 24 },
  { id: "burger", name: "Burger", count: 8 },
  { id: "pizza", name: "Pizza", count: 6 },
  { id: "chicken", name: "Gà rán", count: 5 },
  { id: "drink", name: "Đồ uống", count: 5 }
];

const foods = [
  {
    id: 1,
    name: "Burger Bò Phô Mai",
    description: "Burger bò tươi với phô mai cheddar, rau xanh và sốt đặc biệt",
    price: 10000,
    priceAffterDiscount: 95000,
    image: "/api/placeholder/300/200",
    category: "burger",
    rating: 4.5,
    cookTime: "15-20 phút",
    isPopular: true
  },
  {
    id: 2,
    name: "Pizza Hải Sản",
    description: "Pizza với tôm, mực, phô mai mozzarella trên đế giòn",
    price: 120000,
    priceAffterDiscount: 100000,
    image: "/api/placeholder/300/200",
    category: "pizza",
    rating: 4.8,
    cookTime: "20-25 phút",
    isPopular: true
  },
  {
    id: 3,
    name: "Gà Rán Giòn",
    description: "Gà tươi tẩm ướp 11 loại gia vị, rán vàng giòn",
    price: 95000,
    priceAffterDiscount: 75000,
    image: "/api/placeholder/300/200",
    category: "chicken",
    rating: 4.3,
    cookTime: "10-15 phút"
  },
  {
    id: 4,
    name: "Burger Gà Teriyaki",
    description: "Burger gà với sốt teriyaki Nhật Bản, rau củ tươi",
    price: 75000,
    priceAffterDiscount: 70000,
    image: "/api/placeholder/300/200",
    category: "burger",
    rating: 4.2,
    cookTime: "15-20 phút"
  },
  {
    id: 5,
    name: "Pizza Margherita",
    description: "Pizza truyền thống với cà chua, phô mai mozzarella và húng quế",
    price: 95000,
    priceAffterDiscount: 85000,
    image: "/api/placeholder/300/200",
    category: "pizza",
    rating: 4.6,
    cookTime: "18-22 phút"
  },
  {
    id: 6,
    name: "Coca Cola",
    description: "Nước ngọt có gas, mát lạnh",
    priceAffterDiscount: 20000,
    price: 25000,
    image: "/api/placeholder/300/200",
    category: "drink",
    rating: 4.0,
    cookTime: "Ngay lập tức"
  }
];

const priceRanges = [
  { id: "all", label: "Tất cả giá", min: 0, max: Infinity },
  { id: "under50", label: "Dưới 50,000đ", min: 0, max: 50000 },
  { id: "50to100", label: "50,000đ - 100,000đ", min: 50000, max: 100000 },
  { id: "100to150", label: "100,000đ - 150,000đ", min: 100000, max: 150000 },
  { id: "over150", label: "Trên 150,000đ", min: 150000, max: Infinity }
];

export default function Food() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPriceRange, setSelectedPriceRange] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("name");
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(8); // Số món ăn hiển thị mỗi trang

  const filteredFoods = useMemo(() => {
    let filtered = foods.filter(food => {
      // Filter by category
      const categoryMatch = selectedCategory === "all" || food.category === selectedCategory;
      
      // Filter by price range
      const selectedPrice = priceRanges.find(range => range.id === selectedPriceRange);
      const priceMatch = selectedPrice ? 
        food.price >= selectedPrice.min && food.price <= selectedPrice.max : true;
      
      // Filter by search term
      const searchMatch = food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        food.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      return categoryMatch && priceMatch && searchMatch;
    });

    // Sort results
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        case "popular":
          return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return filtered;
  }, [selectedCategory, selectedPriceRange, searchTerm, sortBy]);

  // Pagination logic
  const totalPages = Math.ceil(filteredFoods.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentFoods = filteredFoods.slice(startIndex, endIndex);

  // Reset to first page when filters change
  useMemo(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedPriceRange, searchTerm, sortBy]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN').format(price) + 'đ';
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Thực đơn</h1>
        <p className="text-lg">Khám phá các món ăn ngon tại FastFood</p>
      </div>

      {/* Search và Filter Controls */}
      <div className="mb-8">
        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Tìm kiếm món ăn..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
          />
        </div>

        {/* Filter Toggle */}
        <div className="flex flex-wrap gap-4 items-center justify-between">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Filter className="w-4 h-4" />
            Bộ lọc
          </button>

          <div className="flex gap-4">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
            >
              <option value="name">Sắp xếp theo tên</option>
              <option value="price-low">Giá thấp đến cao</option>
              <option value="price-high">Giá cao đến thấp</option>
              <option value="rating">Đánh giá cao nhất</option>
              <option value="popular">Phổ biến nhất</option>
            </select>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="mt-4 p-6 bg-gray-50 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Category Filter */}
              <div>
                <h3 className="font-semibold mb-3">Danh mục</h3>
                <div className="space-y-2">
                  {categories.map(category => (
                    <label key={category.id} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        value={category.id}
                        checked={selectedCategory === category.id}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="text-green-600 focus:ring-green-500"
                      />
                      <span>{category.name}</span>
                      <span className="text-gray-500 text-sm">({category.count})</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div>
                <h3 className="font-semibold mb-3">Khoảng giá</h3>
                <div className="space-y-2">
                  {priceRanges.map(range => (
                    <label key={range.id} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="priceRange"
                        value={range.id}
                        checked={selectedPriceRange === range.id}
                        onChange={(e) => setSelectedPriceRange(e.target.value)}
                        className="text-green-600 focus:ring-green-500"
                      />
                      <span>{range.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Clear Filters */}
            <div className="mt-4 pt-4 border-t border-gray-200">
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setSelectedPriceRange("all");
                  setSearchTerm("");
                  setCurrentPage(1);
                }}
                className="text-green-600 hover:text-green-700 font-medium"
              >
                Xóa tất cả bộ lọc
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <p className="text-gray-600">
          Hiển thị {startIndex + 1}-{Math.min(endIndex, filteredFoods.length)} của {filteredFoods.length} món ăn
          {searchTerm && ` cho "${searchTerm}"`}
        </p>
        
        {/* Items per page selector */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Hiển thị:</span>
          <select
            value={itemsPerPage}
            onChange={(e) => {
              setItemsPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
            className="px-3 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 text-sm"
          >
            <option value={8}>8 món</option>
            <option value={12}>12 món</option>
            <option value={16}>16 món</option>
            <option value={24}>24 món</option>
          </select>
        </div>
      </div>

      {/* Food Grid */}
      <Suspense fallback={<FoodGridSkeleton />}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {currentFoods.map(food => (
            <FoodItem key={food.id} food={food} />
          ))}
        </div>
      </Suspense>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-8">
          {/* Pagination Info */}
          <div className="text-sm text-gray-600">
            Trang {currentPage} / {totalPages}
          </div>

          {/* Pagination Controls */}
          <div className="flex items-center gap-2">
            {/* Previous Button */}
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="flex items-center gap-1 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Trước</span>
            </button>

            {/* Page Numbers */}
            <div className="flex gap-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }

                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`px-3 py-2 border rounded-lg ${
                      currentPage === pageNum
                        ? 'bg-green-600 text-white border-green-600'
                        : 'border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            {/* Next Button */}
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="flex items-center gap-1 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="hidden sm:inline">Sau</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Jump to page */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Đi đến:</span>
            <input
              type="number"
              min="1"
              max={totalPages}
              value={currentPage}
              onChange={(e) => {
                const page = parseInt(e.target.value);
                if (page >= 1 && page <= totalPages) {
                  setCurrentPage(page);
                }
              }}
              className="w-16 px-2 py-1 border border-gray-300 rounded text-center focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>
      )}

      {/* No Results */}
      {filteredFoods.length === 0 && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🍽️</div>
          <h3 className="text-2xl font-semibold mb-2">Không tìm thấy món ăn nào</h3>
          <p className="text-gray-600 mb-4">
            Hãy thử điều chỉnh bộ lọc hoặc tìm kiếm với từ khóa khác
          </p>
          <button
            onClick={() => {
              setSelectedCategory("all");
              setSelectedPriceRange("all");
              setSearchTerm("");
              setCurrentPage(1);
            }}
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
          >
            Xóa tất cả bộ lọc
          </button>
        </div>
      )}
    </div>
  );
}