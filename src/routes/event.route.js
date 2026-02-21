const express = require("express");
const router = express.Router();
const eventController = require("../controllers/event.controller");
const validate = require("../middleware/validate.middleware");
const {
  createEventSchema,
  updateEventSchema,
  registerParticipantSchema,
} = require("../validators/event.validator");


router.post("/", validate(createEventSchema), eventController.createEvent);
router.get("/", eventController.listEvents);
router.put("/:id", validate(updateEventSchema), eventController.updateEvent);
router.delete("/:id", eventController.deleteEvent);
router.post(
  "/:id/add-participant",
  validate(registerParticipantSchema),
  eventController.registerParticipant
);


module.exports = router;
