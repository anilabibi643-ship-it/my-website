import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="flex items-center justify-between p-6 border-b">
      
      {/* LEFT SIDE: Logo + Website Name */}
      <Link href="/" className="flex items-center gap-3">
        <Image
          src="/logo.png"   // public/logo.png
          alt="Website Logo"
          width={40}
          height={40}
          priority
        />
        <h1 className="text-xl font-bold">My Website</h1>
      </Link>

      {/* RIGHT SIDE: Navigation */}
      <nav className="flex gap-6 font-medium">
        <Link href="/" className="hover:text-sky-500">
          Home
        </Link>
        <Link href="/about" className="hover:text-sky-500">
          About
        </Link>
        <Link href="/contact" className="hover:text-sky-500">
          Contact
        </Link>
      </nav>

    </header>
  );
}
