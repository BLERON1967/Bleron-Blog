import Link from "next/link";

const years = new Date().getFullYear();

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-12 mt-12">
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="font-bold text-lg mb-4">Trends</h3>
                        <ul className="space-y-2 text-gray-400">
                            <li><Link href="/category/Technology" className="hover:text-white">Technology</Link></li>
                            <li><Link href="/category/Innovation" className="hover:text-white">Innovation</Link></li>
                            <li><Link href="/category/Designs" className="hover:text-white">Designs</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold text-lg mb-4">News</h3>
                        <ul className="space-y-2 text-gray-400">
                            <li><Link href="/category/Tech-Updates" className="hover:text-white">Tech updates</Link></li>
                            <li><Link href="/category/Design" className="hover:text-white">Design</Link></li>
                            <li><Link href="/category/AI" className="hover:text-white">AI</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold text-lg mb-4">History</h3>
                        <ul className="space-y-2 text-gray-400">
                            <li><Link href="/category/" className="hover:text-white">recent posts</Link></li>
                            <li><Link href="/category/" className="hover:text-white">Adventures</Link></li>
                            <li><Link href="/category/" className="hover:text-white"></Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold text-lg mb-4">History</h3>
                        <ul className="space-y-2 text-gray-400">
                            <li><Link href="/category/" className="hover:text-white">About</Link></li>
                            <li><Link href="/category/" className="hover:text-white">Privacy & Policy</Link></li>
                            <li><Link href="/category/" className="hover:text-white">Contact Us</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
                    <p>&copy; {years} Bleron Technews. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}