import { Link, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Navbar */}
      <nav className="bg-white shadow p-4 flex justify-center space-x-8">
        <Link
          to="/"
          className="text-gray-700 hover:text-blue-600 font-medium transition"
        >
          Home
        </Link>
        <Link
          to="/parent"
          className="text-gray-700 hover:text-blue-600 font-medium transition"
        >
          Parent Pdf
        </Link>
        <Link
          to="/about"
          className="text-gray-700 hover:text-blue-600 font-medium transition"
        >
          About Us
        </Link>
      </nav>

      {/* Active page content */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="bg-white shadow-lg rounded-xl w-full max-w-3xl p-6">
          <Outlet />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white shadow p-4 flex justify-center">
        <Link
          to="/"
          className="bg-blue-500 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-600 transition"
        >
          Back to HomePage
        </Link>
      </footer>
    </div>
  );
}
