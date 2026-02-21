const events = require("../models/event.model");
const { sendEmail } = require("../emails/email.service");
const users = require("../models/user.model");
const generateId = require("../utils/generateId");
const ApiError = require("../errors/error.helper");

const createEvent = (data, userId) => {
  const event = {
    id: generateId(),
    ...data,
    organizer: userId,
    participants: [],
  };

  events.push(event);

  return event;
};

const listEvents = () => events;

const updateEvent = (id, data) => {
  const event = events.find((e) => e.id === id);
  if (!event) throw new ApiError(404, "Event not found");

  Object.assign(event, data);

  return event;
};

const deleteEvent = (id) => {
  const index = events.findIndex((e) => e.id === id);
  if (index === -1) throw new ApiError(404, "Event not found");

  events.splice(index, 1);
};

const registerParticipant = async (eventId, data) => {
  const { participantId } = data;
  const event = events.find((e) => e.id === eventId);
  if (!event) throw new ApiError(404, "Event not found");

  if (event.participants.includes(participantId))
    throw new ApiError(400, "Already registered");

  event.participants.push(participantId);

  const user = users.find(u => u.id === participantId);
  
  if (user) {
    await sendEmail({
      to: user.email,
      subject: "Event Registration Successful",
      text: `You have successfully registered for ${event.title}`,
    });
  }

  return event;
};

module.exports = {
  createEvent,
  listEvents,
  updateEvent,
  deleteEvent,
  registerParticipant,
};
