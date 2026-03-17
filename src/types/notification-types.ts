import { Document } from "mongoose";

export interface INotification extends Document {
  type: string;
  data: Record<string, string | number | boolean>;
  is_read?: boolean;
  is_deleted?: boolean;
  agent_id: string;
  buyer_id: string;
  sender_id: string;
  receiver_id: string;
  createdAt?: Date;
  updatedAt?: Date;
}
