const { Router } = require("express");
const { asyncHandler } = require("../middleware/errorHandler");
const { requireAuth, requireRole } = require("../middleware/auth");
const controller = require("../controllers/admin.controller");

const router = Router();

router.use(requireAuth, requireRole("ADMIN"));

router.get("/practitioners", asyncHandler(controller.listPractitioners));
router.patch("/practitioners/:id/verify", asyncHandler(controller.setVerified));
router.get("/metrics", asyncHandler(controller.metrics));

module.exports = router;
