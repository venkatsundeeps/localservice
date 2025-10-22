export default function Footer() {
  return (
    <footer className="bg-white border-t">
      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row justify-between items-center">
        <p className="text-sm text-gray-600">
          © {new Date().getFullYear()} Local Service Co. All rights reserved.
        </p>
        <div className="mt-4 sm:mt-0 space-x-4">
          <a href="#" className="text-gray-600 hover:text-blue-600">
            Facebook
          </a>
          <a href="#" className="text-gray-600 hover:text-blue-600">
            Twitter
          </a>
          <a href="#" className="text-gray-600 hover:text-blue-600">
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
