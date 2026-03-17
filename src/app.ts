import express from "express";
import * as dotenv from "dotenv";
import messageRoutes from "./routes/notification-routes";
import { connectToDB } from "./config/db";
import cors from "cors";
import passport from "./config/passport";
import { authMiddleware } from "./helpers/auth-helper";
const path = require("path");

const app = express();

connectToDB();

dotenv.config();

app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "index.html"));
});

app.use(passport.initialize());

app.use(express.json());

app.use("/api/notifications", authMiddleware, messageRoutes);

app.use(cors());

const PORT = process.env.PORT || 3004;
app.listen(PORT, () => {
  console.log(
    `Server is running on ${process.env.BACKEND_API_ENDPOINT}:${PORT}`
  );
});
