"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    setIsLoggedIn(!!token);
  }, []);

  const logout = () => {
    localStorage.removeItem("accessToken");
    router.push("/login");
  };

  return (
    <nav className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="text-3xl font-bold text-black">
          🏠 RealEstate
        </Link>

        <div className="flex flex-wrap items-center gap-4">
          <Link href="/home" className="text-gray-700 hover:text-black font-medium">
            Browse
          </Link>
          {isLoggedIn ? (
            <>
              <Link href="/my-properties" className="text-gray-700 hover:text-black font-medium">
                My Properties
              </Link>
              <button
                type="button"
                onClick={logout}
                className="text-gray-700 hover:text-black font-medium"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-gray-700 hover:text-black font-medium">
                Login
              </Link>
              <Link href="/register" className="text-gray-700 hover:text-black font-medium">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
