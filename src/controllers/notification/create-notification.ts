import * as dotenv from "dotenv";
import { Request, Response } from "express";
import { io } from "socket.io-client";

import {
  isAgentExistsById,
  isBuyerExistsById,
} from "../../helpers/validation/auth-validator";
import { validateNotification } from "../../helpers/validation/notification-helper";
import NotificationModel from "../../models/notification";
import { INotification } from "../../types/notification-types";

dotenv.config();

const socket = io(`${process.env.SOCKET_SERVICE_ENDPOINT}`);

const createNotification = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const {
      agent_id,
      buyer_id,
      receiver_id,
      sender_id,
      data,
      type,
    }: INotification = req.body;

    const { error } = validateNotification(req.body);

    if (error) {
      res
        .status(400)
        .json({ status: false, message: error.details[0].message });
      return;
    }

    if (!(await isAgentExistsById(agent_id))) {
      res.status(400).send({ status: false, message: "Invalid Agent ID." });
      return;
    }

    if (!(await isBuyerExistsById(buyer_id))) {
      res.status(400).send({ status: false, message: "Invalid Buyer ID." });
      return;
    }

    const existingNotification: INotification | null =
      await NotificationModel.findOne({
        agent_id,
        buyer_id,
        type,
        is_deleted: false,
      });

    if (existingNotification) {
      res.status(400).json({
        status: false,
        message: "Notification Already exists.",
      });
      return;
    }

    const newNotification: INotification = new NotificationModel({
      agent_id,
      buyer_id,
      receiver_id,
      sender_id,
      data,
      type,
    });

    const savedNotification: INotification = await newNotification.save();

    socket.emit("createNotification", savedNotification);

    res.status(201).json({
      status: true,
      message: "Notification created successfully",
      agentBuyerProperty: savedNotification,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: false, message: "Internal Server Error" });
  }
};

export default createNotification;
