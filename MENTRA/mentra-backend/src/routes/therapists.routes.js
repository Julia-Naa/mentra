const { Router } = require("express");
const { asyncHandler } = require("../middleware/errorHandler");
const { requireAuth } = require("../middleware/auth");
const controller = require("../controllers/therapists.controller");
const reviewsController = require("../controllers/reviews.controller");

const router = Router();

router.use(requireAuth);

router.get("/", asyncHandler(controller.list));
router.get("/:id", asyncHandler(controller.getOne));
router.get("/:id/reviews", asyncHandler(reviewsController.listForTherapist));

module.exports = router;
