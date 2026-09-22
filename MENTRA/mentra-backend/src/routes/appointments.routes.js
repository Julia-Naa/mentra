const { Router } = require("express");
const { asyncHandler } = require("../middleware/errorHandler");
const { requireAuth } = require("../middleware/auth");
const controller = require("../controllers/appointments.controller");
const reviewsController = require("../controllers/reviews.controller");

const router = Router();

router.use(requireAuth);

router.get("/", asyncHandler(controller.list));
router.post("/", asyncHandler(controller.create));
router.patch("/:id", asyncHandler(controller.respond));
router.delete("/:id", asyncHandler(controller.cancel));
router.post("/:id/notes", asyncHandler(controller.setNotes));
router.post("/:id/review", asyncHandler(reviewsController.create));

module.exports = router;
