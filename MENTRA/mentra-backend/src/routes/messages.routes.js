const { Router } = require("express");
const { asyncHandler } = require("../middleware/errorHandler");
const { requireAuth } = require("../middleware/auth");
const controller = require("../controllers/messages.controller");

const router = Router();

router.use(requireAuth);

router.get("/conversations", asyncHandler(controller.conversations));
router.get("/unread-count", asyncHandler(controller.unreadCount));
router.get("/", asyncHandler(controller.thread));
router.post("/", asyncHandler(controller.send));

module.exports = router;
