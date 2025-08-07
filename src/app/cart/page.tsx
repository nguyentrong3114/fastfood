export default function CartPage() {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="max-w-md mx-auto p-6  shadow-md mt-10">   
                <h2 className="text-2xl font-bold mb-6 text-center">Giỏ hàng</h2>
                <p className="text-center text-gray-600">Giỏ hàng của bạn hiện đang trống.</p>
                <div className="mt-6 text-center">
                    <a
                        href="/"
                        className="text-green-600 hover:underline"
                    >
                        Quay lại trang chủ
                    </a>
                </div>
            </div>
        </div>
    );
}