const router = require("express").Router();
const userRoute = require("../routes/user.route");
const eventRoute = require("../routes/event.route");

router.use("/users", userRoute);
router.use("/events", eventRoute);

module.exports = router;
