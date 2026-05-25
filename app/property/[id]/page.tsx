import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar/page";
import InquirySection from "@/components/InquiryModal";

interface Property {
  id: string;
  title: string;
  description: string;
  city: string;
  location: string;
  price: number;
  bedrooms: number;
  propertyType: string;
  images?: string[];
  userId: string;
  createdAt: string;
  owner?: {
    name: string;
    email: string;
  };
}

const API_BASE_URL = process.env.API_URL || "http://localhost:5000/api";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

async function getPropertyById(id: string): Promise<Property | null> {
  const response = await fetch(`${API_BASE_URL}/properties/${id}`, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    return null;
  }

  return response.json();
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const property = await getPropertyById(id);
  const title = property
    ? `${property.title} in ${property.city}`
    : "Property not found";
  const description = property
    ? property.description.slice(0, 160)
    : "View property details on Real Estate Platform.";

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/property/${id}`,
    },
    openGraph: property
      ? {
          title,
          description,
          url: `${SITE_URL}/property/${id}`,
          type: "article",
          images: property.images?.[0]
            ? [
                {
                  url: property.images[0],
                  alt: property.title,
                },
              ]
            : undefined,
        }
      : undefined,
  };
}

export const revalidate = 60;

export default async function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const property = await getPropertyById(id);

  if (!property) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-8">
        <Link
          href="/home"
          className="mb-6 inline-block text-blue-600 hover:text-blue-700 font-medium"
        >
          ← Back to Browse
        </Link>

        <div className="bg-gray-200 rounded-lg overflow-hidden mb-8 h-96 flex items-center justify-center">
          {property.images && property.images.length > 0 ? (
            <img
              src={property.images[0]}
              alt={property.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-gray-400 text-6xl">🏠</div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mb-6">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6 mb-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{property.title}</h1>
              <p className="text-gray-600">📍 {property.city}, {property.location}</p>
            </div>
            <div className="text-right">
              <p className="text-5xl font-bold text-green-600">
                ₹{property.price.toLocaleString()}
              </p>
            </div>
          </div>

          <p className="text-gray-700 text-lg mb-6">{property.description}</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 pb-8 border-b">
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm">Bedrooms</p>
              <p className="text-3xl font-bold text-blue-600">{property.bedrooms}</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm">Property Type</p>
              <p className="text-lg font-bold text-green-600">{property.propertyType}</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm">City</p>
              <p className="text-lg font-bold text-purple-600">{property.city}</p>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm">Price per Unit</p>
              <p className="text-lg font-bold text-orange-600">₹{property.price.toLocaleString()}</p>
            </div>
          </div>

          {property.owner && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm mb-2">Listed By</p>
              <p className="text-lg font-semibold text-gray-900">{property.owner.name}</p>
              <p className="text-gray-600">{property.owner.email}</p>
            </div>
          )}
        </div>

        <InquirySection propertyId={id} />
      </div>
    </div>
  );
}
