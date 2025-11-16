const express = require("express");
const router = express.Router();
const controller = require("../controller/controller");

router.get(["/", "/discover"], controller.renderDiscover);

// API endpoints for pagination and filtering
router.get("/api/buddies", controller.getBuddies);
router.get("/api/events", controller.getEvents);

router.get("/buddies/new", controller.renderBuddyNew);
router.post("/buddies", controller.createBuddy);

router.get("/events/new", controller.renderEventNew);
router.post("/events", controller.createEvent);

router.post("/admin/buddies/:id/delete", controller.deleteBuddy);
router.post("/admin/buddies/:id/edit", controller.editBuddy);
router.post("/admin/events/:id/delete", controller.deleteEvent);
router.post("/admin/events/:id/edit", controller.editEvent);

module.exports = router;
