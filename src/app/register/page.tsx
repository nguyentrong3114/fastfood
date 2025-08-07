"use client"
import { Facebook, Eye, EyeOff, Mail, Lock, User, ArrowRight } from 'lucide-react'
import { FaGoogle } from "react-icons/fa";
import { useState } from 'react';

export default function RegisterPage() {
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        agreeTerms: false
    })

    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value, type, checked } = e.target
        setFormData(prev => ({
            ...prev,
            [id]: type === 'checkbox' ? checked : value
        }))
    }
    return (
        <div className="">
            <div className="min-h-screen">
                <form>
                    <div className="max-w-md mx-auto p-6 rounded-lg shadow-md mt-10">
                        <h2 className="text-2xl font-bold mb-6 text-center">Đăng ký tài khoản</h2>
                        
                        {/* Họ và tên */}
                        <div className="mb-4">
                            <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">Họ và tên</label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                <input
                                    value={formData.fullName}
                                    onChange={handleInput}
                                    type="text"
                                    id="fullName"
                                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                                    placeholder="Nhập họ và tên đầy đủ"
                                    required
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div className="mb-4">
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                <input
                                    value={formData.email}
                                    onChange={handleInput}
                                    type="email"
                                    id="email"
                                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                                    placeholder="Nhập email của bạn"
                                    required
                                />
                            </div>
                        </div>

                        {/* Số điện thoại */}
                        <div className="mb-4">
                            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Số điện thoại</label>
                            <div className="relative">
                                <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                <input
                                    value={formData.phone}
                                    onChange={handleInput}
                                    type="tel"
                                    id="phone"
                                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                                    placeholder="Nhập số điện thoại (VD: 0123456789)"
                                    required
                                />
                            </div>
                        </div>

                        {/* Mật khẩu */}
                        <div className="mb-4">
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Mật khẩu</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                <input
                                    onChange={handleInput}
                                    value={formData.password}
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                                    placeholder="Nhập mật khẩu (tối thiểu 8 ký tự)"
                                    required
                                    minLength={8}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-green-600 transition"
                                >
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>

                        {/* Xác nhận mật khẩu */}
                        <div className="mb-4">
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">Xác nhận mật khẩu</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                <input
                                    onChange={handleInput}
                                    value={formData.confirmPassword}
                                    type={showConfirmPassword ? "text" : "password"}
                                    id="confirmPassword"
                                    className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                                    placeholder="Nhập lại mật khẩu"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-green-600 transition"
                                >
                                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                            {formData.password && formData.confirmPassword && formData.password !== formData.confirmPassword && (
                                <p className="text-red-500 text-xs mt-1">Mật khẩu xác nhận không khớp</p>
                            )}
                        </div>

                        {/* Điều khoản */}
                        <div className="mb-6">
                            <label className="flex items-start">
                                <input
                                    type="checkbox"
                                    id="agreeTerms"
                                    checked={formData.agreeTerms}
                                    onChange={handleInput}
                                    className="mt-1 mr-2 text-green-600 focus:ring-green-500"
                                    required
                                />
                                <span className="text-sm text-gray-600">
                                    Tôi đồng ý với{' '}
                                    <a href="/terms" className="text-green-600 hover:underline">Điều khoản sử dụng</a>
                                    {' '}và{' '}
                                    <a href="/privacy" className="text-green-600 hover:underline">Chính sách bảo mật</a>
                                </span>
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={!formData.agreeTerms || formData.password !== formData.confirmPassword}
                            className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition flex items-center justify-center space-x-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
                        >
                            <ArrowRight />
                            <span>Đăng ký tài khoản</span>
                        </button>
                    </div>
                </form>
                <div className="text-center mt-4 w-1/2 max-w-md mx-auto">
                    <p className="text-sm text-gray-500">Hoặc đăng ký bằng</p>
                    <div className="flex flex-col gap-3 mt-4 ">
                        <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition flex items-center justify-center">
                            <Facebook className="w-5 h-5 mr-2" />
                            <span>Đăng ký với Facebook</span>
                        </button>
                        <button className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition flex items-center justify-center">
                            <FaGoogle className="w-5 h-5 mr-2" />
                            <span>Đăng ký với Google</span>
                        </button>
                    </div>
                    <div>
                        <p className="text-center text-sm text-gray-500 mt-4">
                            Đã có tài khoản? <a href="/login" className="text-green-600 hover:underline">Đăng nhập ngay</a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}