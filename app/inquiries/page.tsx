"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar/page";
import api from "@/app/lib/api";
import { toast } from "react-toastify";

interface Inquiry {
  id: string;
  message: string;
  propertyId: string;
  userId: string;
  createdAt: string;
  property?: {
    title: string;
    city: string;
    price: number;
  };
  user?: {
    name: string;
    email: string;
  };
}

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      router.push("/login");
      return;
    }
    fetchInquiries();
  }, [router]);

  const fetchInquiries = async () => {
    try {
      setLoading(true);
      const response = await api.get("/inquiries");
      setInquiries(response.data.data || []);
    } catch (error) {
      console.error("Failed to fetch inquiries:", error);
      toast.error("Failed to load inquiries");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Inquiries</h1>

        {loading ? (
          <div className="text-center py-8">
            <p className="text-gray-600">Loading inquiries...</p>
          </div>
        ) : inquiries.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No inquiries found</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {inquiries.map((inquiry) => (
              <div
                key={inquiry.id}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
              >
                <div className="mb-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">
                        {inquiry.property?.title || "Unknown Property"}
                      </h2>
                      <p className="text-gray-600 text-sm mt-1">
                        📍 {inquiry.property?.city || "Unknown City"}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-green-600">
                        ₹{inquiry.property?.price?.toLocaleString() || "N/A"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <p className="text-gray-800">{inquiry.message}</p>
                </div>

                <div className="flex justify-between items-center text-sm text-gray-500">
                  <div>
                    <span className="font-medium">From:</span> {inquiry.user?.name || "Unknown"}{" "}
                    ({inquiry.user?.email || "No email"})
                  </div>
                  <div>{formatDate(inquiry.createdAt)}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
