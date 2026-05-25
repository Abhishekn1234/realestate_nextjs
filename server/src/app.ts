import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import authRoutes from "./modules/auth/auth.routes";
import propertyRoutes from "./modules/property.routes";
import inquiryRoutes from "./modules/inquiry.routes";
import { errorMiddleware } from "./middleware/error.middleware";

const app = express();
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./swagger";

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json());

app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/inquiries", inquiryRoutes);


app.use(errorMiddleware);

export default app;