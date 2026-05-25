"use client";

import api from "@/app/lib/api";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

interface InquirySectionProps {
  propertyId?: string;
}

export default function InquirySection({ propertyId }: InquirySectionProps) {
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);


  const fetchInquiries = async () => {
    if (!propertyId) return;
    try {
      const res = await api.get(`/inquiries?propertyId=${propertyId}`);
      setInquiries(res.data.data || []);
    } catch (err) {
      console.error("Error fetching inquiries:", err);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    setIsLoggedIn(!!token);
    fetchInquiries();
  }, [propertyId]);

  const createInquiry = async () => {
    if (!message.trim()) {
      setError("Please enter a message");
      toast.error("Please enter a message");
      return;
    }
    if (!propertyId) {
      setError("Property ID is required");
      toast.error("Property ID is required");
      return;
    }

    try {
      setLoading(true);
      setError("");
      await api.post("/inquiries", {
        message,
        propertyId,
      });

      setMessage("");
      toast.success("Inquiry sent successfully!");
      fetchInquiries();
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || "Error sending inquiry";
      toast.error(errorMsg);
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  if (!propertyId) {
    return null;
  }

  return (
    <div className="mt-10 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">📩 Inquiries</h2>

      {isLoggedIn ? (
        <>
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
              {error}
            </div>
          )}
          <div className="flex gap-2 mb-6">
            <textarea
              className="border border-gray-300 p-3 flex-1 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Write your inquiry message..."
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
          <button
            onClick={createInquiry}
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Inquiry"}
          </button>

          {error && error.toLowerCase().includes("already") && (
            <div className="mt-4 text-sm p-3 bg-amber-50 border border-amber-200 rounded text-amber-800">
              You already sent an inquiry for this property.
            </div>
          )}
        </>
      ) : (
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg text-blue-700 text-sm">
          Please <a href="/login" className="font-medium underline">login</a> to send an inquiry
        </div>
      )}

      <div className="mt-6 space-y-3">
        {inquiries.length > 0 ? (
          inquiries.map((inquiry: any) => (
            <div key={inquiry.id} className="border border-gray-200 p-4 rounded-lg bg-gray-50">
              <p className="text-sm text-gray-600 mb-2">
                <strong>Message:</strong> {inquiry.message}
              </p>
              <p className="text-xs text-gray-500">
                {new Date(inquiry.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))
        ) : (
          <div className="text-center text-gray-500 py-4">
            No inquiries yet
          </div>
        )}
      </div>
    </div>
  );
}
