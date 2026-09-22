const { Router } = require("express");
const { asyncHandler } = require("../middleware/errorHandler");
const { requireAuth } = require("../middleware/auth");
const controller = require("../controllers/notifications.controller");

const router = Router();

router.use(requireAuth);

router.get("/", asyncHandler(controller.list));
router.get("/unread-count", asyncHandler(controller.unreadCount));
router.patch("/:id/read", asyncHandler(controller.markRead));
router.post("/read-all", asyncHandler(controller.markAllRead));

module.exports = router;
