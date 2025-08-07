'use client'

import { useState } from 'react'
import { Facebook, Eye, EyeOff, Mail, Lock, User, ArrowRight } from 'lucide-react'
import { FaGoogle } from "react-icons/fa";

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target
        if (id === 'email') {
            setEmail(value)
        } else if (id === 'password') {
            setPassword(value)
        }
    }

    return (
        <div className="">
            <div className="min-h-screen">
                <form>
                    <div className="max-w-md mx-auto p-6 rounded-lg shadow-md mt-10">
                        <h2 className="text-2xl font-bold mb-6 text-center">Đăng nhập</h2>
                        <div className="mb-4">
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                <input
                                    value={email}
                                    onChange={handleInput}
                                    type="email"
                                    id="email"
                                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                                    placeholder="Nhập email của bạn"
                                    required
                                />
                            </div>
                        </div>
                        <div className="mb-4">
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Mật khẩu</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                <input
                                    onChange={handleInput}
                                    value={password}
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                                    placeholder="Nhập mật khẩu của bạn"
                                    required
                                />
                                <button
                                    type="button"
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-green-600 transition"
                                >
                                </button>
                            </div>
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition flex items-center justify-center space-x-2"
                        >
                            <ArrowRight />
                            <span>Đăng nhập</span>
                        </button>
                    </div>
                </form>
                <div className="text-center mt-4 w-1/2 max-w-md mx-auto">
                    <p className="text-sm text-gray-500">Hoặc đăng nhập bằng</p>
                    <div className="flex flex-col gap-3 mt-4 ">
                        <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition flex items-center justify-center">
                            <Facebook className="w-5 h-5 mr-2" />
                            <span>Đăng nhập với Facebook</span>
                        </button>
                        <button className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition flex items-center justify-center">
                            <FaGoogle className="w-5 h-5 mr-2" />
                            <span>Đăng nhập với Google</span>
                        </button>
                    </div>
                    <div>
                        <p className="text-center text-sm text-gray-500 mt-4">
                            Chưa có tài khoản? <a href="/register" className="text-green-600 hover:underline">Đăng ký ngay</a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

