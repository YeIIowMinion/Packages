import Joi from "joi";

export const schema = Joi.object({
  sender: Joi.string().min(2).max(30).required(),
  receiver: Joi.string().min(2).max(30).required(),
  address: Joi.string().min(3).max(25).required(),
  status: Joi.string.valid("created", "in_transit", "cancelled", "delivered"),
}).min(1);
