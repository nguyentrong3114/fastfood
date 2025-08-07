export function Footer() {
    return (
        <footer className=" py-6">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center">
                    <p className="text-sm">&copy; {new Date().getFullYear()} FastFood. All rights reserved.</p>
                    <nav className="space-x-4">
                        <a href="#privacy" className="text-gray-400 hover:text-white transition">Privacy Policy</a>
                        <a href="#terms" className="text-gray-400 hover:text-white transition">Terms of Service</a>
                    </nav>
                </div>
            </div>
        </footer>
    );
}