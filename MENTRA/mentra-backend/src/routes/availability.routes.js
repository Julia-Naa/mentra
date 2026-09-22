const { Router } = require("express");
const { asyncHandler } = require("../middleware/errorHandler");
const { requireAuth } = require("../middleware/auth");
const controller = require("../controllers/availability.controller");

const router = Router();

router.use(requireAuth);

router.get("/rules", asyncHandler(controller.getRules));
router.put("/rules", asyncHandler(controller.putRules));
router.patch("/accepting", asyncHandler(controller.setAccepting));
router.get("/slots", asyncHandler(controller.getSlots));

module.exports = router;
