const eventServices = require("../services/event.service");

const createEvent = async (req, res) => {
  try {
    const event = await eventServices.createEvent(req.body, req.user.id);
    res.status(201).json({
      success: true,
      message: "Event created successfully",
      data: event,
    });
  } catch (error) {
     res.status(500).json({
       success: false,
       message: error.message || "Internal server error",
     });
  }
};

const listEvents = async (req, res) => {
  try {
    let events = await eventServices.listEvents();

    if (req.user.role === "attendee") {
       events = events
         .filter((event) => event.participants.includes(req.user.id))
         .map((event) => ({
           ...event,
           participants: [req.user.id],
         }));
    }

    res.status(200).json({
      success: true,
      message: "Events listed successfully",
      data: events,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};

const updateEvent = async (req, res) => {
  try {
    const event = await eventServices.updateEvent(req.params.id, req.body);
    res.status(200).json({
      success: true,
      message: "Event updated successfully",
      data: event,
    });
  } catch (error) {
     res.status(500).json({
       success: false,
       message: error.message || "Internal server error",
     });
  }
};

const deleteEvent = async (req, res) => {
  try {
    const event = await eventServices.deleteEvent(req.params.id);
    res.status(200).json({
      success: true,
      message: "Event deleted successfully",
      data: event,
    });
  } catch (error) {
     res.status(500).json({
       success: false,
       message: error.message || "Internal server error",
     });
  }
};

const registerParticipant = async (req, res) => {
  try {
    const event = await eventServices.registerParticipant(req.params.id,req.body);
    res.status(200).json({
      success: true,
      message: "Participant registered successfully",
      data: event,
    });
  } catch (error) {
     res.status(500).json({
       success: false,
       message: error.message || "Internal server error",
     });
  }
};

module.exports = {
  createEvent,
  listEvents,
  updateEvent,
  deleteEvent,
  registerParticipant,
};
