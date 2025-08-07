import Link from "next/link";
import { ShoppingCart } from 'lucide-react';

export function Header() {
    return (
        <header className="bg-white shadow">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-green-600">FastFood</h1>
                <nav className="space-x-4">
                    <Link href="/" className="text-gray-700 hover:text-green-600 transition">Trang chủ</Link>
                    <Link href="/foods" className="text-gray-700 hover:text-green-600 transition">Thực đơn</Link>
                    <Link href="/about" className="text-gray-700 hover:text-green-600 transition">Giới thiệu</Link>
                    <Link href="/contact" className="text-gray-700 hover:text-green-600 transition">Liên hệ</Link>
                </nav>
                <nav className="flex items-center space-x-4">
                    <Link href="/cart" className="text-gray-700 hover:text-green-600 transition">
                        <ShoppingCart />
                    </Link>
                    <Link href="/login" className="ml-4 text-gray-700 hover:text-green-600 transition">Đăng nhập</Link>
                </nav>
            </div>
        </header>
    );
}
