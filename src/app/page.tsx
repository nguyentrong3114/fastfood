import {
  ShoppingBag,
  Phone,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  MessageCircle,
  Store,
  Users,
  ChefHat,
  Calendar,
  Zap
} from "lucide-react";
import { BestSeller } from "@/components/BestSeller";
import { Food } from "@/types/Food";
import { Banner } from "@/components/Banner";
import banner1 from "../../public/img/Banner/TNAGP1.webp";
import banner2 from "../../public/img/Banner/TNAGP2.webp";
import banner3 from "../../public/img/Banner/TNAGP2.webp";
import banner4 from "../../public/img/Banner/TNAGP4.webp";
import { Category } from "@/components/Category";
import { FoodItem } from "@/components/Food";

export default function Home() {
  const bestSellerData = [] as Food[];
  const FoodItemData = [
    {
      id: "food01",
      name: "Burger Đặc Biệt",
      description: "Thịt bò tươi, phô mai, rau xanh và sốt đặc biệt",
      price: 85000,
      priceAffterDiscount: 95000,
      category: "Burger"
    },
    {
      id: "food02",
      name: "Pizza Hải Sản",
      description: "Tôm, mực, phô mai mozzarella trên đế pizza giòn",
      price: 120000,
      priceAffterDiscount: 140000,
      category: "Pizza"
    },
    {
      id: "food03",
      name: "Gà Rán Giòn",
      description: "Gà tươi tẩm ướp 11 loại gia vị, rán giòn hoàn hảo",
      price: 65000,
      priceAffterDiscount: 75000,
      category: "Gà Rán"
    }
  ];

  const categoryData = [
    {
      id: "fast01",
      name: "Món Mới",
      image: "/img/category/category1.jpg",
      type: "/mon-moi"
    },
    {
      id: "fast02",
      name: "Combo 1 Người",
      image: "/img/category/category2.jpg",
      type: "/mon-moi"

    },
    {
      id: "fast03",
      name: "Combo Nhóm",
      image: "/img/category/category3.jpg",
      type: "/mon-moi"

    },
    {
      id: "fast04",
      name: "Món Ăn Vặt",
      image: "/img/category/category4.jpg",
      type: "/mon-moi"

    },
    {
      id: "fast05",
      name: "Nước Uống",
      image: "/img/category/category5.jpg",
      type: "/mon-moi"

    }]
  const bannerData = [
    {
      url: "/menu",
      imageSrc: banner1.src,
      imageAlt: "Banner 1"
    },
    {
      url: "/about",
      imageSrc: banner2.src,
      imageAlt: "Banner 2"
    },
    {
      url: "/contact",
      imageSrc: banner3.src,
      imageAlt: "Banner 3"
    },
    {
      url: "/menu",
      imageSrc: banner4.src,
      imageAlt: "Banner 4"
    }
  ];
  return (
    <div className="min-h-screen">
      <section className="py-16">
        <Banner data={bannerData} />
      </section>
      {/* Hero Section */}
      <BestSeller data={bestSellerData} />
      <section className="gird px-16">
        <Category category={categoryData} />
      </section>
      {/* Featured Menu */}

      {/* You Would Like Section */}
      <section className="py-16 bg-gray-50">
        <div>
          <h2 className="text-3xl font-bold text-center mb-8">Bạn có thể thích</h2>
        </div>
        <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {FoodItemData.map((food) => (
            <FoodItem key={food.id} food={food} />
          ))}
        </div>
      </section>
      {/* About Section */}
      <section id="about" className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-4xl font-bold mb-6">Về chúng tôi</h3>
              <p className="text-lg mb-6">
                FastFood đã phục vụ khách hàng hơn 10 năm với cam kết mang đến những món ăn nhanh
                chất lượng cao, hương vị đậm đà và dịch vụ tận tâm.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-3xl font-bold text-green-600">1000+</div>
                  <div>Khách hàng hài lòng</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <div className="text-3xl font-bold text-yellow-600">50+</div>
                  <div>Món ăn đa dạng</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-3xl font-bold text-blue-600">10+</div>
                  <div>Năm kinh nghiệm</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-3xl font-bold text-purple-600">24/7</div>
                  <div>Phục vụ</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-100 to-yellow-100 rounded-2xl p-8 text-center">
              <Store className="w-20 h-20 mx-auto mb-4 text-green-600" />
              <h4 className="text-2xl font-bold mb-4">Nhà hàng hiện đại</h4>
              <p>
                Không gian thoáng mát, sạch sẽ và phục vụ nhanh chóng
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-green-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-4xl font-bold mb-8">Liên hệ đặt hàng</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mb-4">
                <Phone className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Hotline</h4>
              <p className="text-yellow-200">1900-1234</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mb-4">
                <MapPin className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Địa chỉ</h4>
              <p className="text-yellow-200">123 Đường ABC, Quận 1, TP.HCM</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mb-4">
                <Clock className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Giờ mở cửa</h4>
              <p className="text-yellow-200">24/7 - Tất cả các ngày</p>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
}
