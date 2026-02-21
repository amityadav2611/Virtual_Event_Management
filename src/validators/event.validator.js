const Joi = require("joi");

exports.createEventSchema = Joi.object({
  title: Joi.string().trim().required().messages({
    "string.empty": "Title is required",
    "any.required": "Title is required",
  }),

  date: Joi.string().trim().required().messages({
    "string.empty": "Date is required",
    "any.required": "Date is required",
  }),

  time: Joi.string().trim().required().messages({
    "string.empty": "Time is required",
    "any.required": "Time is required",
  }),

  description: Joi.string().trim().required().messages({
    "string.empty": "Description is required",
    "any.required": "Description is required",
  }),
});

exports.updateEventSchema = Joi.object({
  title: Joi.string().trim().messages({
    "string.empty": "Title cannot be empty",
  }),

  date: Joi.string().trim().messages({
    "string.empty": "Date cannot be empty",
  }),

  time: Joi.string().trim().messages({
    "string.empty": "Time cannot be empty",
  }),

  description: Joi.string().trim().messages({
    "string.empty": "Description cannot be empty",
  }),
})
  .min(1)
  .messages({
    "object.min": "At least one field is required to update",
  });

  exports.registerParticipantSchema = Joi.object({
    participantId: Joi.string().required().messages({
      "string.empty": "participantId  is required",
      "any.required": "participantId is required",
    }),
  });
