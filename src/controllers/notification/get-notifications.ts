import { Request, Response } from "express";
import notification from "../../models/notification";
import { INotification } from "../../types/notification-types";
import { IUser } from "../../types/user-types";

const getNotifications = async (req: Request, res: Response) => {
  try {
    const userData = req.user as IUser;
    const { page, page_size } = req.query;

    const pageNum = parseInt(page as string) || 1;
    const size = parseInt(page_size as string) || 10;

    const skip = (pageNum - 1) * size;

    const notifications: INotification[] = await notification
      .find({ receiver_id: userData._id, is_deleted: false })
      .sort({ created_at: -1 })
      .skip(skip)
      .limit(size);

    res.status(200).json({ status: true, data: notifications });
  } catch (error) {
    console.error("Error getting notifications:", error);
    res.status(500).json({ status: false, message: "Internal server error" });
  }
};

export default getNotifications;
