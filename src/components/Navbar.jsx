export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0">
            <span className="text-2xl font-bold tracking-wide">Users</span>
          </div>
          <div className="flex">
            <ul className="flex space-x-6">
              <li>
                <a
                  href="/"
                  className="block py-2 px-4 rounded hover:bg-gray-700 transition-colors duration-200"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="block py-2 px-4 rounded hover:bg-gray-700 transition-colors duration-200"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  className="block py-2 px-4 rounded hover:bg-gray-700 transition-colors duration-200"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="block py-2 px-4 rounded hover:bg-gray-700 transition-colors duration-200"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}
