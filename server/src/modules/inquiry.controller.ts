import { Request, Response } from "express";
import { prisma } from "../config/db";

export const getInquiries = async (req: Request, res: Response) => {
  try {
    console.log("Fetching inquiries...");
    const where: any = {};
    if (req.query.propertyId) {
      where.propertyId = String(req.query.propertyId);
    }

    const inquiries = await prisma.inquiry.findMany({
      where,
      include: {
        property: {
          select: {
            id: true,
            title: true,
            city: true,
            price: true,
          },
        },
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    console.log("Inquiries fetched successfully:", inquiries.length);
    res.json({
      data: inquiries,
    });
  } catch (error) {
    console.error("Error fetching inquiries:", error);
    res.status(500).json({
      message: "Failed to fetch inquiries",
    });
  }
};
export const createInquiry = async (req: any, res: Response) => {
  try {
    console.log("Creating inquiry for user:", req.user?.id);
    const { propertyId, message } = req.body;

    if (!propertyId || !message) {
      return res.status(400).json({
        message: "Property ID and message are required",
      });
    }

    const existing = await prisma.inquiry.findFirst({
      where: {
        propertyId,
        userId: req.user.id,
      },
    });

    if (existing) {
      return res.status(400).json({
        message: "Inquiry already submitted",
      });
    }

    const inquiry = await prisma.inquiry.create({
      data: {
        propertyId,
        message,
        userId: req.user.id,
      },
    });

    console.log("Inquiry created successfully:", inquiry.id);
    res.status(201).json(inquiry);
  } catch (error) {
    console.error("Error creating inquiry:", error);
    const err = error as Error;
    res.status(500).json({
      message: err.message,
    });
  }
};