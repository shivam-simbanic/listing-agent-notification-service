import { INotification } from "./../../types/notification-types";
import Joi from "joi";

const notificationSchema = Joi.object({
  type: Joi.string()
    .valid(
      "invitation_create",
      "invitation_update",
      "invitation_delete",
      "property_shared",
      "property_event_create",
      "property_event_update",
      "property_event_delete"
    )
    .required(),
  agent_id: Joi.string().required(),
  buyer_id: Joi.string().required(),
  data: Joi.object().required(),
  sender_id: Joi.string().required(),
  receiver_id: Joi.string().required(),
});

export function validateNotification(reqBody: INotification) {
  return notificationSchema.validate(reqBody);
}
