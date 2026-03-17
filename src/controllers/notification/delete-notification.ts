import { Request, Response } from "express";

import NotificationModel from "../../models/notification";
import { INotification } from "../../types/notification-types";

const softDeleteNotification = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    const updatedNotification: INotification | null =
      await NotificationModel.findOneAndUpdate(
        { _id: id, is_deleted: false },
        { $set: { is_deleted: true } },
        { new: true }
      );

    if (!updatedNotification) {
      res.status(404).json({
        status: false,
        message: "Notification not found or already deleted",
      });
      return;
    }

    res.status(200).json({
      status: true,
      message: "Notification deleted successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: false, message: "Internal Server Error" });
  }
};

export default softDeleteNotification;
