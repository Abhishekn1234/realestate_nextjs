import { z } from "zod";

export const propertySchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  city: z.string(),
  location: z.string(),
  price: z.number(),
  bedrooms: z.number(),
  propertyType: z.string(),
  images: z.array(z.string())
});