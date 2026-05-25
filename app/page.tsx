"use client";

import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar/page";

export default function HomePage() {
  const router = useRouter();

  return (
    <>
      <Navbar />

     
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">Find Your Dream Home</h1>
          <p className="text-xl mb-8 text-blue-100">
            Explore thousands of properties and find the perfect one for you
          </p>
          <button
            onClick={() => router.push("/home")}
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition"
          >
            Start Browsing
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-lg text-center">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-bold mb-2">Easy Search</h3>
            <p className="text-gray-600">Search through thousands of properties with advanced filters</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg text-center">
            <div className="text-4xl mb-4">📧</div>
            <h3 className="text-xl font-bold mb-2">Quick Inquiries</h3>
            <p className="text-gray-600">Send inquiries directly to property owners instantly</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg text-center">
            <div className="text-4xl mb-4">🛡️</div>
            <h3 className="text-xl font-bold mb-2">Secure Listings</h3>
            <p className="text-gray-600">Verified properties and protected seller information</p>
          </div>
        </div>
      </div>
    </>
  );
}