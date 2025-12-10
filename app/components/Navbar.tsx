import Link from "next/link";

export default function Navbar() {
  return (
    <header className="w-full border-b border-gray-200 bg-white py-4">
      <div className="max-w-4xl mx-auto px-6 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-gray-900 hover:text-blue-600 transition">
          Dev<span className="text-blue-600">Blog</span>
        </Link>

        <nav className="flex gap-6">
          <Link href="/" className="text-sm font-medium text-gray-600 hover:text-black transition">
            Home
          </Link>
          <Link href="#" className="text-sm font-medium text-gray-600 hover:text-black transition">
            Sobre
          </Link>
        </nav>
      </div>
    </header>
  )
}