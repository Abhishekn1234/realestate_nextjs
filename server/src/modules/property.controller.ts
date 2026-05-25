import { Request, Response } from "express";
import { prisma } from "../config/db";
import { propertySchema } from "./property.validation";

// =========================
// SAFE QUERY HELPER
// =========================
const getString = (v: any): string | undefined => {
  if (!v) return undefined;
  if (Array.isArray(v)) return String(v[0]);
  return String(v);
};

// =========================
// CREATE PROPERTY
// =========================
export const createProperty = async (req: any, res: Response) => {
  try {
    console.log("Creating property - User:", req.user);
    const validatedData = propertySchema.parse(req.body);

    const property = await prisma.property.create({
      data: {
        ...validatedData,
        userId: req.user.id,
      },
    });

    console.log("Property created successfully:", property.id);
    res.status(201).json(property);
  } catch (error) {
    const err = error as Error;
    console.error("Error creating property:", err);
    res.status(500).json({ message: err.message });
  }
};

// =========================
// GET PROPERTIES (FILTER + PAGINATION SAFE)
// =========================
export const getProperties = async (req: Request, res: Response) => {
  try {
    const {
      city,
      propertyType,
      minPrice,
      maxPrice,
      bedrooms,
      page,
      limit,
      sortBy,
      sortOrder,
      my,
    } = req.query;

    const cityValue = getString(city);
    const typeValue = getString(propertyType);

    const bedroomsValue = bedrooms !== undefined
      ? Number(getString(bedrooms))
      : undefined;

    const min = minPrice !== undefined ? Number(getString(minPrice)) : undefined;
    const max = maxPrice !== undefined ? Number(getString(maxPrice)) : undefined;

    const pageNumber = Math.max(1, Number(getString(page) || 1));
    const limitNumber = Math.max(1, Number(getString(limit) || 10));
    const skip = (pageNumber - 1) * limitNumber;

    const sortByValue = getString(sortBy);
    const sortOrderValue = getString(sortOrder);

    const allowedSortBy = new Set([
      "createdAt",
      "price",
      "bedrooms",
      "title",
      "propertyType",
    ]);

    const allowedSortOrder = new Set(["asc", "desc"]);

    const finalSortBy = allowedSortBy.has(sortByValue || "")
      ? (sortByValue as any)
      : "createdAt";
    const finalSortOrder = allowedSortOrder.has(sortOrderValue || "")
      ? (sortOrderValue as any)
      : "desc";

    const where: any = {
      ...(cityValue && { city: cityValue }),
      ...(typeValue && { propertyType: typeValue }),
      ...(bedroomsValue !== undefined && { bedrooms: bedroomsValue }),
      ...(min !== undefined || max !== undefined
        ? {
            price: {
              ...(min !== undefined && { gte: min }),
              ...(max !== undefined && { lte: max }),
            },
          }
        : {}),
    };

    if (getString(my) === "true") {
      // Endpoint is NOT protected at the router level, but if the client is authenticated,
      // auth middleware should attach req.user.
      const userId = (req as any).user?.id;
      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }
      where.userId = userId;
    }

    const [total, properties] = await Promise.all([
      prisma.property.count({ where }),
      prisma.property.findMany({
        where,
        skip,
        take: limitNumber,
        orderBy: {
          [finalSortBy]: finalSortOrder,
        },
      }),
    ]);

    const totalPages = Math.max(1, Math.ceil(total / limitNumber));

    res.json({
      data: properties,
      pagination: {
        page: pageNumber,
        limit: limitNumber,
        total,
        totalPages,
      },
    });
  } catch (error) {
    const err = error as Error;
    res.status(500).json({ message: err.message });
  }
};

// =========================
// GET PROPERTY BY ID
// =========================
export const getPropertyById = async (req: Request, res: Response) => {
  try {
    const property = await prisma.property.findUnique({
      where: {
        id: String(req.params.id),
      },
      include: {
        owner: true,
      },
    });

    if (!property) {
      return res.status(404).json({
        message: "Property not found",
      });
    }

    res.json(property);
  } catch (error) {
    const err = error as Error;
    res.status(500).json({ message: err.message });
  }
};

// =========================
// UPDATE PROPERTY
// =========================
export const updateProperty = async (req: any, res: Response) => {
  try {
    console.log("Updating property - ID:", req.params.id, "User:", req.user);
    const property = await prisma.property.findUnique({
      where: { id: String(req.params.id) },
    });

    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    console.log("Property userId:", property.userId, "Request user id:", req.user.id);

    if (property.userId !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized - You are not the owner" });
    }

    const validatedData = propertySchema.partial().parse(req.body);

    const updated = await prisma.property.update({
      where: { id: String(req.params.id) },
      data: validatedData,
    });

    console.log("Property updated successfully:", updated.id);
    res.json(updated);
  } catch (error) {
    const err = error as Error;
    console.error("Error updating property:", err);
    res.status(500).json({ message: err.message });
  }
};

// =========================
// DELETE PROPERTY
// =========================
export const deleteProperty = async (req: any, res: Response) => {
  try {
    console.log("Deleting property - ID:", req.params.id, "User:", req.user);
    const property = await prisma.property.findUnique({
      where: { id: String(req.params.id) },
    });

    if (!property) {
      return res.status(404).json({
        message: "Property not found",
      });
    }

    console.log("Property userId:", property.userId, "Request user id:", req.user.id);

    if (property.userId !== req.user.id) {
      return res.status(403).json({
        message: "Unauthorized - You are not the owner",
      });
    }

    await prisma.property.delete({
      where: { id: String(req.params.id) },
    });

    console.log("Property deleted successfully:", req.params.id);
    res.json({
      message: "Property deleted successfully",
    });
  } catch (error) {
    const err = error as Error;
    console.error("Error deleting property:", err);
    res.status(500).json({ message: err.message });
  }
};