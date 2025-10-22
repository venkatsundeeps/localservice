import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="shrink-0">
            <Link href="#">
              <span className="text-xl font-bold">Plumbing</span>
            </Link>
          </div>
          <nav className="hidden md:flex space-x-8">
            <Link href="#home" className="text-gray-700 hover:text-blue-600">
              Home
            </Link>
            <Link
              href="#services"
              className="text-gray-700 hover:text-blue-600"
            >
              Services
            </Link>
            <Link href="#about" className="text-gray-700 hover:text-blue-600">
              About
            </Link>
            <Link href="#contact" className="text-gray-700 hover:text-blue-600">
              Contact
            </Link>
          </nav>
          <div className="md:hidden">
            {/* simple mobile placeholder - can be replaced with menu button */}
            <button aria-label="Open menu" className="text-gray-700">
              Menu
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
