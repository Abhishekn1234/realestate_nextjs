"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar/page";
import PropertyModal from "@/components/PropertyModal";
import api from "@/app/lib/api";
import Link from "next/link";
import Footer from "@/components/Footer";
import { toast } from "react-toastify";

export default function HomePage() {
  const [properties, setProperties] = useState<any[]>([]);
  const [pagination, setPagination] = useState<{
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  }>({ page: 1, limit: 10, total: 0, totalPages: 1 });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(false);

  const [filters, setFilters] = useState({
    city: "",
    propertyType: "",
    minPrice: "",
    maxPrice: "",
    bedrooms: "",
    page: "1",
    limit: "10",
    sortBy: "createdAt",
    sortOrder: "desc",
  });

  const [form, setForm] = useState({
    id: "",
    title: "",
    city: "",
    location: "",
    price: 0,
    bedrooms: 0,
    propertyType: "",
    description: "",
    images: [] as string[],
  });

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    setIsLoggedIn(!!token);
    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    fetchProperties();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();

      if (filters.city) params.append("city", filters.city);
      if (filters.propertyType) params.append("propertyType", filters.propertyType);
      if (filters.minPrice) params.append("minPrice", filters.minPrice);
      if (filters.maxPrice) params.append("maxPrice", filters.maxPrice);
      if (filters.bedrooms) params.append("bedrooms", filters.bedrooms);

      params.append("page", filters.page || "1");
      params.append("limit", filters.limit || "10");

      params.append("sortBy", filters.sortBy);
      params.append("sortOrder", filters.sortOrder);

      const res = await api.get(`/properties?${params.toString()}`);
      setProperties(res.data.data || []);
      setPagination(
        res.data.pagination || {
          page: 1,
          limit: 10,
          total: 0,
          totalPages: 1,
        }
      );
    } catch (error) {
      console.error("Error fetching properties:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // refetch when pagination/sort changes
    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    fetchProperties();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.page, filters.limit, filters.sortBy, filters.sortOrder]);

  const handleFilterChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const applyFilters = () => {
    setFilters((prev) => ({ ...prev, page: "1" }));
  };

  const resetFilters = () => {
    setFilters({
      city: "",
      propertyType: "",
      minPrice: "",
      maxPrice: "",
      bedrooms: "",
      page: "1",
      limit: "10",
      sortBy: "createdAt",
      sortOrder: "desc",
    });
  };

  const handleCreateClick = () => {
    if (!isLoggedIn) {
      toast.warning("Please login to create a property");
      return;
    }

    setEditMode(false);
    setForm({
      id: "",
      title: "",
      city: "",
      location: "",
      price: 0,
      bedrooms: 0,
      propertyType: "",
      description: "",
      images: [],
    });

    setIsModalOpen(true);
  };

  const handleEdit = (property: any) => {
    if (!isLoggedIn) {
      toast.warning("Please login to edit properties");
      return;
    }

    setEditMode(true);
    setForm(property);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this property?")) return;

    try {
      await api.delete(`/properties/${id}`);
      toast.success("Property deleted successfully");
      // eslint-disable-next-line @typescript-eslint/no-floating-promises
      fetchProperties();
    } catch (error: any) {
      const message = error.response?.data?.message || "Error deleting property";
      toast.error(message);
    }
  };

  const handleSubmit = async () => {
    if (
      !form.title ||
      !form.city ||
      !form.location ||
      !form.description ||
      !form.bedrooms ||
      !form.propertyType
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      if (editMode) {
        await api.put(`/properties/${form.id}`, form);
      } else {
        await api.post("/properties", form);
      }

      setIsModalOpen(false);
      toast.success(
        editMode ? "Property updated successfully" : "Property saved successfully"
      );
      // eslint-disable-next-line @typescript-eslint/no-floating-promises
      fetchProperties();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Error saving property");
    }
  };

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto p-6">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">🏘️ Browse Properties</h1>
          {isLoggedIn && (
            <button
              onClick={handleCreateClick}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-medium"
            >
              + Create Property
            </button>
          )}
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-xl font-bold mb-4">🔍 Filters</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            <input
              type="text"
              name="city"
              placeholder="City"
              value={filters.city}
              onChange={handleFilterChange}
              className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
            />

            <select
              name="propertyType"
              value={filters.propertyType}
              onChange={handleFilterChange}
              className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Types</option>
              <option value="Apartment">Apartment</option>
              <option value="House">House</option>
              <option value="Commercial">Commercial</option>
              <option value="Land">Land</option>
              <option value="Villa">Villa</option>
            </select>

            <input
              type="number"
              name="minPrice"
              placeholder="Min Price"
              value={filters.minPrice}
              onChange={handleFilterChange}
              className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="number"
              name="maxPrice"
              placeholder="Max Price"
              value={filters.maxPrice}
              onChange={handleFilterChange}
              className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="number"
              name="bedrooms"
              placeholder="Bedrooms"
              value={filters.bedrooms}
              onChange={handleFilterChange}
              className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
            />

            <select
              name="sortBy"
              value={filters.sortBy}
              onChange={handleFilterChange}
              className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
            >
              <option value="createdAt">Newest</option>
              <option value="price">Price</option>
              <option value="bedrooms">Bedrooms</option>
              <option value="title">Title</option>
              <option value="propertyType">Property Type</option>
            </select>

            <select
              name="sortOrder"
              value={filters.sortOrder}
              onChange={handleFilterChange}
              className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
            >
              <option value="desc">Descending</option>
              <option value="asc">Ascending</option>
            </select>
          </div>

          <div className="flex gap-3 mt-4">
            <button
              onClick={applyFilters}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Apply Filters
            </button>
            <button
              onClick={resetFilters}
              className="bg-gray-300 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-400 transition font-medium"
            >
              Reset
            </button>
          </div>
        </div>

        {loading && (
          <div className="text-center text-gray-600 text-lg py-8">
            Loading properties...
          </div>
        )}

        {!loading && properties.length > 0 && (
          <>
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-gray-600">
                Page <span className="font-semibold">{pagination.page}</span> of{" "}
                <span className="font-semibold">{pagination.totalPages}</span>
                {pagination.total ? ` (Total: ${pagination.total})` : ""}
              </p>

              <div className="flex gap-3">
                <button
                  onClick={() =>
                    setFilters((p) => ({
                      ...p,
                      page: String(Math.max(1, Number(p.page) - 1)),
                    }))
                  }
                  disabled={Number(pagination.page) <= 1}
                  className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 disabled:opacity-50"
                >
                  Prev
                </button>
                <button
                  onClick={() =>
                    setFilters((p) => ({
                      ...p,
                      page: String(
                        Math.min(Number(pagination.totalPages), Number(p.page) + 1)
                      ),
                    }))
                  }
                  disabled={Number(pagination.page) >= Number(pagination.totalPages)}
                  className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map((property: any) => (
                <div
                  key={property.id}
                  className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition"
                >
                  <div className="h-48 bg-gradient-to-r from-blue-400 to-blue-600 flex items-center justify-center">
                    {property.images && property.images.length > 0 ? (
                      <img
                        src={property.images[0]}
                        alt={property.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-white text-4xl">🏠</div>
                    )}
                  </div>

                  <div className="p-4">
                    <h3 className="text-xl font-bold mb-2 truncate">{property.title}</h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {property.description}
                    </p>

                    <div className="space-y-2 text-sm text-gray-700 mb-4">
                      <p>
                        <span className="font-semibold">📍 Location:</span> {property.city},{" "}
                        {property.location}
                      </p>
                      <p>
                        <span className="font-semibold">💰 Price:</span> PKR{" "}
                        {property.price.toLocaleString()}
                      </p>
                      <p>
                        <span className="font-semibold">🛏️ Bedrooms:</span> {property.bedrooms}
                      </p>
                      <p>
                        <span className="font-semibold">🏢 Type:</span> {property.propertyType}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <Link
                        href={`/property/${property.id}`}
                        className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-center text-sm font-medium"
                      >
                        View Details
                      </Link>

                      {isLoggedIn && (
                        <>
                          <button
                            onClick={() => handleEdit(property)}
                            className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition text-sm font-medium"
                          >
                            ✏️ Edit
                          </button>
                          <button
                            onClick={() => handleDelete(property.id)}
                            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition text-sm font-medium"
                          >
                            🗑️ Delete
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {!loading && properties.length === 0 && (
          <div className="text-center text-gray-600 text-lg py-12">
            No properties found. Try adjusting your filters.
          </div>
        )}
      </div>

      <PropertyModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        form={form}
        setForm={setForm}
        onSubmit={handleSubmit}
        editMode={editMode}
      />

      <div className="max-w-7xl mx-auto p-6 mt-12">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-2">Trusted Sellers</h3>
            <p className="text-gray-600">All sellers are verified and listings are screened.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-2">Fast Responses</h3>
            <p className="text-gray-600">Get inquiries delivered instantly to owners.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-2">Secure Payments</h3>
            <p className="text-gray-600">We recommend secure payment methods for all transactions.</p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

