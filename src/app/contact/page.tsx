"use client";

import { useState } from "react";
import Image from "next/image";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  MessageCircle,
  User,
  Building,
  Globe,
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  Star,
  CheckCircle
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'general',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const branches = [
    {
      id: 1,
      name: "Chi nhánh Quận 1",
      address: "123 Nguyễn Huệ, Quận 1, TP.HCM",
      phone: "(028) 1234 5678",
      hours: "06:00 - 23:00",
      image: "/api/placeholder/300/200",
      isMain: true
    },
    {
      id: 2,
      name: "Chi nhánh Quận 3", 
      address: "456 Võ Văn Tần, Quận 3, TP.HCM",
      phone: "(028) 2345 6789",
      hours: "06:00 - 22:30",
      image: "/api/placeholder/300/200"
    },
    {
      id: 3,
      name: "Chi nhánh Thủ Đức",
      address: "789 Võ Văn Ngân, Thủ Đức, TP.HCM", 
      phone: "(028) 3456 7890",
      hours: "06:30 - 22:00",
      image: "/api/placeholder/300/200"
    },
    {
      id: 4,
      name: "Chi nhánh Tân Bình",
      address: "321 Cộng Hòa, Tân Bình, TP.HCM",
      phone: "(028) 4567 8901", 
      hours: "06:00 - 23:00",
      image: "/api/placeholder/300/200"
    }
  ];

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Hotline đặt hàng",
      details: ["1900 1234 (24/7)", "1800 5678 (Miễn phí)"],
      color: "text-green-600"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email hỗ trợ",
      details: ["order@fastfood.vn", "support@fastfood.vn"],
      color: "text-blue-600"
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "Chat trực tuyến",
      details: ["Facebook Messenger", "Zalo: 0901234567"],
      color: "text-purple-600"
    },
    {
      icon: <Building className="w-6 h-6" />,
      title: "Văn phòng chính",
      details: ["123 Đường ABC, Quận 1", "TP. Hồ Chí Minh"],
      color: "text-orange-600"
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'general',
        message: ''
      });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-700 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-5xl font-bold mb-6">Liên hệ với chúng tôi</h1>
            <p className="text-xl mb-8 leading-relaxed">
              Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn. 
              Hãy liên hệ ngay để được tư vấn và phục vụ tốt nhất!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="bg-white/20 px-4 py-2 rounded-full">📞 Hotline 24/7</span>
              <span className="bg-white/20 px-4 py-2 rounded-full">💬 Chat trực tuyến</span>
              <span className="bg-white/20 px-4 py-2 rounded-full">📧 Phản hồi nhanh</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Thông tin liên hệ</h2>
              <p className="text-gray-600">Nhiều cách để bạn có thể liên hệ với chúng tôi</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                  <div className={`${info.color} mb-4`}>
                    {info.icon}
                  </div>
                  <h3 className="font-semibold text-lg mb-3">{info.title}</h3>
                  <div className="space-y-1">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-gray-600 text-sm">{detail}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                <h2 className="text-3xl font-bold mb-6">Gửi tin nhắn cho chúng tôi</h2>
                <p className="text-gray-600 mb-8">
                  Điền thông tin vào form bên dưới, chúng tôi sẽ phản hồi trong vòng 24 giờ.
                </p>

                {isSubmitted ? (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                    <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-green-800 mb-2">Gửi thành công!</h3>
                    <p className="text-green-600">
                      Cảm ơn bạn đã liên hệ. Chúng tôi sẽ phản hồi sớm nhất có thể.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Họ và tên *
                        </label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                            placeholder="Nhập họ và tên"
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email *
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                            placeholder="Nhập email"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Số điện thoại
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                            placeholder="Nhập số điện thoại"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Chủ đề
                        </label>
                        <select
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                        >
                          <option value="general">Tư vấn chung</option>
                          <option value="order">Đặt hàng</option>
                          <option value="complaint">Khiếu nại</option>
                          <option value="partnership">Hợp tác</option>
                          <option value="franchise">Nhượng quyền</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nội dung tin nhắn *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={5}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                        placeholder="Nhập nội dung bạn muốn gửi..."
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 focus:ring-2 focus:ring-green-500 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                          <span>Đang gửi...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          <span>Gửi tin nhắn</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>

              {/* Map & Office Info */}
              <div>
                <h2 className="text-3xl font-bold mb-6">Vị trí văn phòng</h2>
                <div className="bg-gray-100 rounded-lg h-64 mb-6 flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <MapPin className="w-12 h-12 mx-auto mb-2" />
                    <p>Bản đồ Google Maps</p>
                    <p className="text-sm">(Tích hợp thực tế khi deploy)</p>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h3 className="font-semibold text-lg mb-4">Văn phòng chính</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-green-600 mt-1" />
                      <div>
                        <p className="font-medium">Địa chỉ</p>
                        <p className="text-gray-600">123 Đường ABC, Quận 1, TP. Hồ Chí Minh</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-green-600 mt-1" />
                      <div>
                        <p className="font-medium">Giờ làm việc</p>
                        <p className="text-gray-600">Thứ 2 - Chủ nhật: 8:00 - 22:00</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-green-600 mt-1" />
                      <div>
                        <p className="font-medium">Điện thoại</p>
                        <p className="text-gray-600">(028) 1234 5678</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Branches Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Hệ thống cửa hàng</h2>
              <p className="text-gray-600">Tìm cửa hàng FastFood gần bạn nhất</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {branches.map((branch) => (
                <div key={branch.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <Image
                      src={branch.image}
                      alt={branch.name}
                      width={300}
                      height={200}
                      className="w-full h-40 object-cover"
                    />
                    {branch.isMain && (
                      <div className="absolute top-2 right-2 bg-green-600 text-white px-2 py-1 rounded text-xs font-medium">
                        Cửa hàng chính
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-lg mb-2">{branch.name}</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 mt-0.5 text-green-600" />
                        <span>{branch.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-green-600" />
                        <span>{branch.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-green-600" />
                        <span>{branch.hours}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Social Media & FAQ */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Social Media */}
              <div>
                <h2 className="text-3xl font-bold mb-6">Kết nối với chúng tôi</h2>
                <p className="text-gray-600 mb-8">
                  Theo dõi chúng tôi trên các mạng xã hội để cập nhật thông tin mới nhất về sản phẩm và khuyến mãi.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <a href="#" className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                    <Facebook className="w-6 h-6 text-blue-600" />
                    <div>
                      <p className="font-medium">Facebook</p>
                      <p className="text-sm text-gray-600">50K+ followers</p>
                    </div>
                  </a>
                  <a href="#" className="flex items-center gap-3 p-4 bg-pink-50 rounded-lg hover:bg-pink-100 transition-colors">
                    <Instagram className="w-6 h-6 text-pink-600" />
                    <div>
                      <p className="font-medium">Instagram</p>
                      <p className="text-sm text-gray-600">30K+ followers</p>
                    </div>
                  </a>
                  <a href="#" className="flex items-center gap-3 p-4 bg-red-50 rounded-lg hover:bg-red-100 transition-colors">
                    <Youtube className="w-6 h-6 text-red-600" />
                    <div>
                      <p className="font-medium">YouTube</p>
                      <p className="text-sm text-gray-600">15K+ subscribers</p>
                    </div>
                  </a>
                  <a href="#" className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                    <Twitter className="w-6 h-6 text-blue-500" />
                    <div>
                      <p className="font-medium">Twitter</p>
                      <p className="text-sm text-gray-600">20K+ followers</p>
                    </div>
                  </a>
                </div>
              </div>

              {/* FAQ */}
              <div>
                <h2 className="text-3xl font-bold mb-6">Câu hỏi thường gặp</h2>
                <div className="space-y-4">
                  <details className="bg-gray-50 rounded-lg p-4">
                    <summary className="font-medium cursor-pointer">Thời gian giao hàng là bao lâu?</summary>
                    <p className="mt-2 text-gray-600">
                      Thời gian giao hàng trung bình là 20-30 phút trong nội thành và 30-45 phút ngoại thành.
                    </p>
                  </details>
                  <details className="bg-gray-50 rounded-lg p-4">
                    <summary className="font-medium cursor-pointer">Có giao hàng miễn phí không?</summary>
                    <p className="mt-2 text-gray-600">
                      Miễn phí giao hàng cho đơn hàng từ 200,000đ trong phạm vi 5km từ cửa hàng.
                    </p>
                  </details>
                  <details className="bg-gray-50 rounded-lg p-4">
                    <summary className="font-medium cursor-pointer">Làm thế nào để đặt hàng?</summary>
                    <p className="mt-2 text-gray-600">
                      Bạn có thể đặt hàng qua website, ứng dụng mobile, hoặc gọi hotline 1900 1234.
                    </p>
                  </details>
                  <details className="bg-gray-50 rounded-lg p-4">
                    <summary className="font-medium cursor-pointer">Có chính sách đổi trả không?</summary>
                    <p className="mt-2 text-gray-600">
                      Chúng tôi có chính sách đổi trả trong vòng 24h nếu sản phẩm có vấn đề về chất lượng.
                    </p>
                  </details>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
