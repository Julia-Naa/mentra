const { Router } = require("express");
const { asyncHandler } = require("../middleware/errorHandler");
const { requireAuth } = require("../middleware/auth");
const controller = require("../controllers/auth.controller");

const router = Router();

router.post("/signup", asyncHandler(controller.signup));
router.post("/login", asyncHandler(controller.login));
router.post("/forgot-password/lookup", asyncHandler(controller.forgotPasswordLookup));
router.post("/forgot-password/reset", asyncHandler(controller.forgotPasswordReset));
router.get("/me", requireAuth, asyncHandler(controller.me));

module.exports = router;
