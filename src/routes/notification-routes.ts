import express from "express";
import getNotifications from "../controllers/notification/get-notifications";
import softDeleteNotification from "../controllers/notification/delete-notification";
import createNotification from "../controllers/notification/create-notification";

const router = express.Router();

router.get("/", getNotifications);
router.post("/", createNotification);
router.get("/:id", softDeleteNotification);

export default router;
