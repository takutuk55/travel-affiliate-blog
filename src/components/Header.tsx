import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-blue-600">
          ✈️ たびメモ
        </Link>
        <nav className="flex gap-6 text-sm font-medium text-gray-600">
          <Link href="/" className="hover:text-blue-600">トップ</Link>
          <Link href="/category/国内" className="hover:text-blue-600">国内</Link>
          <Link href="/category/海外" className="hover:text-blue-600">海外</Link>
          <Link href="/about" className="hover:text-blue-600">About</Link>
        </nav>
      </div>
    </header>
  );
}
