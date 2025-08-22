import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">FSD</h1>
      <ul className="flex space-x-6">
        <li>
          <Link href="/" className="hover:text-blue-400">
            Home
          </Link>
        </li>
        <li>
          <Link href="/about" className="hover:text-blue-400">
            About
          </Link>
        </li>
        <li>
          <Link href="/gallery" className="hover:text-blue-400">
            Gallery
          </Link>
        </li>
      </ul>
    </nav>
  );
}
