"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar/page";
import api from "@/app/lib/api";
import { toast } from "react-toastify";

interface Property {
  id: string;
  title: string;
  description: string;
  city: string;
  location: string;
  price: number;
  bedrooms: number;
  propertyType: string;
  images: string[];
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export default function MyPropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Property>>({});
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      router.push("/login");
      return;
    }
    fetchMyProperties();
  }, [router]);

  const fetchMyProperties = async () => {
    try {
      setLoading(true);
      const response = await api.get("/properties");
      const allProperties = response.data.data || [];
      const userId = localStorage.getItem("userId");
      const userProperties = allProperties.filter(
        (p: Property) => p.userId === userId
      );
      setProperties(userProperties);
    } catch (error) {
      console.error("Failed to fetch properties:", error);
      toast.error("Failed to load properties");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (property: Property) => {
    setEditingId(property.id);
    setFormData(property);
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({});
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "price" || name === "bedrooms" ? Number(value) : value,
    });
  };

  const handleSave = async (propertyId: string) => {
    try {
      const updateData = {
        title: formData.title,
        description: formData.description,
        city: formData.city,
        location: formData.location,
        price: formData.price,
        bedrooms: formData.bedrooms,
        propertyType: formData.propertyType,
      };

      await api.put(`/properties/${propertyId}`, updateData);
      toast.success("Property updated successfully");
      setEditingId(null);
      setFormData({});
      fetchMyProperties();
    } catch (error: any) {
      console.error("Failed to update property:", error);
      const message = error.response?.data?.message || "Failed to update property";
      toast.error(message);
    }
  };

  const handleDelete = async (propertyId: string) => {
    if (confirm("Are you sure you want to delete this property?")) {
      try {
        await api.delete(`/properties/${propertyId}`);
        toast.success("Property deleted successfully");
        fetchMyProperties();
      } catch (error: any) {
        console.error("Failed to delete property:", error);
        const message = error.response?.data?.message || "Failed to delete property";
        toast.error(message);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">My Properties</h1>

        {loading ? (
          <div className="text-center py-8">
            <p className="text-gray-600">Loading your properties...</p>
          </div>
        ) : properties.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No properties found</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {properties.map((property) => (
              <div
                key={property.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
              >
                <div className="p-6">
                  {editingId === property.id ? (
                  
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Title
                        </label>
                        <input
                          type="text"
                          name="title"
                          value={formData.title || ""}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Description
                        </label>
                        <textarea
                          name="description"
                          value={formData.description || ""}
                          onChange={handleChange}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            City
                          </label>
                          <input
                            type="text"
                            name="city"
                            value={formData.city || ""}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Location
                          </label>
                          <input
                            type="text"
                            name="location"
                            value={formData.location || ""}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Price
                          </label>
                          <input
                            type="number"
                            name="price"
                            value={formData.price || ""}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Bedrooms
                          </label>
                          <input
                            type="number"
                            name="bedrooms"
                            value={formData.bedrooms || ""}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Type
                          </label>
                          <select
                            name="propertyType"
                            value={formData.propertyType || ""}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                          >
                            <option value="">Select Type</option>
                            <option value="Apartment">Apartment</option>
                            <option value="Villa">Villa</option>
                            <option value="House">House</option>
                            <option value="Commercial">Commercial</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex gap-3 pt-4">
                        <button
                          onClick={() => handleSave(property.id)}
                          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                        >
                          Save
                        </button>
                        <button
                          onClick={handleCancel}
                          className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500 transition"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                  
                    <>
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h2 className="text-2xl font-bold text-gray-900">
                            {property.title}
                          </h2>
                          <p className="text-gray-600 mt-1">{property.description}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-3xl font-bold text-green-600">
                            ₹{property.price.toLocaleString()}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-4 gap-4 mb-6 text-gray-700">
                        <div>
                          <span className="font-medium">City:</span> {property.city}
                        </div>
                        <div>
                          <span className="font-medium">Location:</span> {property.location}
                        </div>
                        <div>
                          <span className="font-medium">Bedrooms:</span> {property.bedrooms}
                        </div>
                        <div>
                          <span className="font-medium">Type:</span> {property.propertyType}
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <button
                          onClick={() => handleEdit(property)}
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(property.id)}
                          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
                        >
                          Delete
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
