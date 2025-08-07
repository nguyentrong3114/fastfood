"use client";

import Image from "next/image";
import { 
  Award, 
  Users, 
  Clock, 
  Heart, 
  Star, 
  MapPin, 
  Phone, 
  Mail,
  ChefHat,
  Truck,
  Shield,
  Leaf
} from "lucide-react";

export default function AboutPage() {
  const stats = [
    {
      icon: <Users className="w-8 h-8 text-green-600" />,
      number: "50,000+",
      label: "Khách hàng hài lòng"
    },
    {
      icon: <Award className="w-8 h-8 text-green-600" />,
      number: "15+",
      label: "Năm kinh nghiệm"
    },
    {
      icon: <ChefHat className="w-8 h-8 text-green-600" />,
      number: "100+",
      label: "Món ăn đa dạng"
    },
    {
      icon: <MapPin className="w-8 h-8 text-green-600" />,
      number: "25+",
      label: "Chi nhánh toàn quốc"
    }
  ];

  const values = [
    {
      icon: <Heart className="w-12 h-12 text-red-500" />,
      title: "Tình yêu ẩm thực",
      description: "Chúng tôi đặt tình yêu và đam mê vào từng món ăn, mang đến trải nghiệm tuyệt vời nhất cho khách hàng."
    },
    {
      icon: <Shield className="w-12 h-12 text-blue-500" />,
      title: "An toàn thực phẩm",
      description: "Cam kết sử dụng nguyên liệu tươi ngon, đảm bảo vệ sinh an toàn thực phẩm theo tiêu chuẩn quốc tế."
    },
    {
      icon: <Clock className="w-12 h-12 text-orange-500" />,
      title: "Phục vụ nhanh chóng",
      description: "Với hệ thống bếp hiện đại và đội ngũ chuyên nghiệp, chúng tôi cam kết phục vụ nhanh chóng."
    },
    {
      icon: <Leaf className="w-12 h-12 text-green-500" />,
      title: "Thân thiện môi trường",
      description: "Sử dụng bao bì thân thiện môi trường, góp phần bảo vệ hành tinh xanh cho thế hệ tương lai."
    }
  ];

  const team = [
    {
      name: "Nguyễn Văn Chef",
      role: "Bếp trưởng",
      image: "/api/placeholder/200/200",
      description: "15 năm kinh nghiệm trong ngành ẩm thực, chuyên gia về burger và pizza Âu Mỹ."
    },
    {
      name: "Trần Thị Manager",
      role: "Quản lý vận hành",
      image: "/api/placeholder/200/200",
      description: "Chuyên gia quản lý chuỗi nhà hàng với hơn 10 năm kinh nghiệm trong ngành F&B."
    },
    {
      name: "Lê Văn Quality",
      role: "Trưởng phòng chất lượng",
      image: "/api/placeholder/200/200",
      description: "Đảm bảo chất lượng thực phẩm và dịch vụ đạt tiêu chuẩn cao nhất."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-600 to-green-700 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-5xl font-bold mb-6">Về FastFood</h1>
            <p className="text-xl mb-8 leading-relaxed">
              Hơn 15 năm mang đến những trải nghiệm ẩm thực tuyệt vời với các món ăn nhanh 
              chất lượng cao, phục vụ nhanh chóng và giá cả hợp lý.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="bg-white/20 px-4 py-2 rounded-full">🏆 Thương hiệu uy tín</span>
              <span className="bg-white/20 px-4 py-2 rounded-full">⚡ Giao hàng nhanh</span>
              <span className="bg-white/20 px-4 py-2 rounded-full">💯 Chất lượng đảm bảo</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-800 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-6">Câu chuyện của chúng tôi</h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    FastFood ra đời từ năm 2008 với khát vọng mang đến những món ăn nhanh 
                    chất lượng cao với hương vị đậm đà, phù hợp với khẩu vị người Việt.
                  </p>
                  <p>
                    Bắt đầu từ một cửa hàng nhỏ tại Hà Nội, chúng tôi đã không ngừng phát triển 
                    và mở rộng. Ngày nay, FastFood đã có mặt tại hơn 25 tỉnh thành trên cả nước.
                  </p>
                  <p>
                    Với đội ngũ đầu bếp chuyên nghiệp và hệ thống quản lý chất lượng nghiêm ngặt, 
                    chúng tôi cam kết mang đến những trải nghiệm ẩm thực tuyệt vời nhất.
                  </p>
                </div>
                <div className="mt-8">
                  <button className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors">
                    Xem thực đơn
                  </button>
                </div>
              </div>
              <div className="relative">
                <Image
                  src="/api/placeholder/500/400"
                  alt="Câu chuyện FastFood"
                  width={500}
                  height={400}
                  className="rounded-lg shadow-lg"
                />
                <div className="absolute -bottom-6 -right-6 bg-green-600 text-white p-6 rounded-lg shadow-lg">
                  <div className="text-2xl font-bold">15+</div>
                  <div className="text-sm">Năm kinh nghiệm</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Giá trị cốt lõi</h2>
              <p className="text-gray-600 text-lg">
                Những giá trị mà chúng tôi luôn theo đuổi và duy trì
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div key={index} className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow">
                  <div className="flex justify-center mb-4">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Đội ngũ lãnh đạo</h2>
              <p className="text-gray-600 text-lg">
                Những con người tài năng đứng sau thành công của FastFood
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <div key={index} className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-shadow">
                  <div className="relative w-32 h-32 mx-auto mb-4">
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={128}
                      height={128}
                      className="rounded-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                  <p className="text-green-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="text-center p-8 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Sứ mệnh</h3>
                <p className="text-gray-700 leading-relaxed">
                  Mang đến những trải nghiệm ẩm thực tuyệt vời, phục vụ khách hàng với 
                  tình yêu và sự tận tâm. Chúng tôi cam kết cung cấp thực phẩm chất lượng cao, 
                  an toàn và ngon miệng với giá cả hợp lý.
                </p>
              </div>
              <div className="text-center p-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Star className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Tầm nhìn</h3>
                <p className="text-gray-700 leading-relaxed">
                  Trở thành thương hiệu thức ăn nhanh hàng đầu Việt Nam, được khách hàng 
                  tin tưởng và yêu mến. Mở rộng ra khu vực và góp phần nâng tầm ẩm thực 
                  Việt Nam trên bản đồ thế giới.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-16 bg-green-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8">Liên hệ với chúng tôi</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center">
                <MapPin className="w-8 h-8 mb-4" />
                <h3 className="font-semibold mb-2">Địa chỉ</h3>
                <p className="text-center">
                  123 Đường ABC, Quận 1<br />
                  TP. Hồ Chí Minh
                </p>
              </div>
              <div className="flex flex-col items-center">
                <Phone className="w-8 h-8 mb-4" />
                <h3 className="font-semibold mb-2">Hotline</h3>
                <p>1900 1234</p>
                <p className="text-sm opacity-90">24/7 hỗ trợ khách hàng</p>
              </div>
              <div className="flex flex-col items-center">
                <Mail className="w-8 h-8 mb-4" />
                <h3 className="font-semibold mb-2">Email</h3>
                <p>info@fastfood.vn</p>
                <p className="text-sm opacity-90">Phản hồi trong 24h</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
