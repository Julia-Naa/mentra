const { Router } = require("express");
const { asyncHandler } = require("../middleware/errorHandler");
const { requireAuth } = require("../middleware/auth");
const controller = require("../controllers/moods.controller");

const router = Router();

router.use(requireAuth);

router.post("/", asyncHandler(controller.create));
router.get("/today", asyncHandler(controller.today));
router.get("/history", asyncHandler(controller.history));

module.exports = router;
