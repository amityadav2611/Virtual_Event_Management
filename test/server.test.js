const tap = require("tap");
const supertest = require("supertest");

const app = require("../app");

const server = supertest(app);

let organizerToken = "";
let attendeeToken = "";
let eventId = "";
let attendeeId = "";

/*
==================================
REGISTER ORGANIZER
==================================
*/

tap.test("POST /users/register - organizer", async (t) => {
  const res = await server.post("/users/register").send({
    name: "Organizer User",
    email: "organizer@gmail.com",
    password: "123456",
    role: "organizer",
  });


  t.ok(res.status === 200 || res.status === 201);
});

/*
==================================
REGISTER ATTENDEE
==================================
*/

tap.test("POST /users/register - attendee", async (t) => {
  const res = await server.post("/users/register").send({
    name: "Attendee User",
    email: "attendee@gmail.com",
    password: "123456",
    role: "attendee",
  });
    attendeeId = res.body.data.id;
  t.ok(res.status === 200 || res.status === 201);
});

/*
==================================
LOGIN ORGANIZER
==================================
*/

tap.test("POST /users/login - organizer", async (t) => {
  const res = await server.post("/users/login").send({
    email: "organizer@gmail.com",
    password: "123456",
  });

  organizerToken = res.body.data.accessToken;

  t.equal(res.status, 200);
  t.ok(organizerToken);
});

/*
==================================
LOGIN ATTENDEE
==================================
*/

tap.test("POST /users/login - attendee", async (t) => {
  const res = await server.post("/users/login").send({
    email: "attendee@gmail.com",
    password: "123456",
  });

  attendeeToken = res.body.data.accessToken;

  t.equal(res.status, 200);
  t.ok(attendeeToken);
});

/*
==================================
CREATE EVENT (Organizer only)
==================================
*/

tap.test("POST /events - create event", async (t) => {
  const res = await server
    .post("/events")
    .set("Authorization", `Bearer ${organizerToken}`)
    .send({
      title: "Party Event",
      date: "2026-02-21",
      time: "02:00PM",
      description: "Test event",
    });

  eventId = res.body?.data?.id;

  t.ok(res.status === 200 || res.status === 201);
  t.ok(eventId);
});

/*
==================================
ATTENDEE SHOULD NOT CREATE EVENT
==================================
*/

tap.test("POST /events - attendee forbidden", async (t) => {
  const res = await server
    .post("/events")
    .set("Authorization", `Bearer ${attendeeToken}`)
    .send({
      title: "Invalid Event",
      date: "2026-02-21",
      time: "02:00PM",
      description: "Not allowed",
    });

  t.equal(res.status, 403);
});

/*
==================================
ADD PARTICIPANT (Organizer)
==================================
*/


tap.test("POST /events/:id/add-participant", async (t) => {
  const res = await server
    .post(`/events/${eventId}/add-participant`)
    .set("Authorization", `Bearer ${organizerToken}`)
    .send({
      participantId: `${attendeeId}`,
    });

  t.ok(res.status === 200 || res.status === 201);
});

/*
==================================
GET EVENTS (Organizer view)
==================================
*/

tap.test("GET /events organizer", async (t) => {
  const res = await server
    .get("/events")
    .set("Authorization", `Bearer ${organizerToken}`);

  t.equal(res.status, 200);
});

/*
==================================
GET EVENTS (Attendee view)
==================================
*/

tap.test("GET /events attendee", async (t) => {
  const res = await server
    .get("/events")
    .set("Authorization", `Bearer ${attendeeToken}`);

  t.equal(res.status, 200);
});

/*
==================================
UPDATE EVENT (Organizer)
==================================
*/

tap.test("PUT /events/:id", async (t) => {
  const res = await server
    .put(`/events/${eventId}`)
    .set("Authorization", `Bearer ${organizerToken}`)
    .send({
      title: "Updated Event",
    });

  t.equal(res.status, 200);
});

/*
==================================
DELETE EVENT (Organizer)
==================================
*/

tap.test("DELETE /events/:id", async (t) => {
  const res = await server
    .delete(`/events/${eventId}`)
    .set("Authorization", `Bearer ${organizerToken}`);

  t.equal(res.status, 200);
});

/*
==================================
INVALID EVENT AFTER DELETE
==================================
*/

tap.test("GET deleted event", async (t) => {
  const res = await server
    .get("/events")
    .set("Authorization", `Bearer ${organizerToken}`);

  t.ok(res.status === 200);
});

tap.teardown(() => {
  process.exit(0);
});
