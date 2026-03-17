import mongoose, { Schema } from "mongoose";
import { INotification } from "../types/notification-types";

const notificationSchema: Schema = new Schema(
  {
    type: {
      type: String,
      required: true,
    },
    data: {
      type: Schema.Types.Mixed,
      required: true,
    },
    is_read: {
      type: Boolean,
      default: false,
    },
    is_deleted: {
      type: Boolean,
      default: false,
    },
    agent_id: {
      type: Schema.Types.ObjectId,
      ref: "Agent",
      required: true,
    },
    buyer_id: {
      type: Schema.Types.ObjectId,
      ref: "Buyer",
      required: true,
    },
    sender_id: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    receiver_id: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const notificationModel = mongoose.model<INotification>(
  "notification",
  notificationSchema
);

export default notificationModel;
