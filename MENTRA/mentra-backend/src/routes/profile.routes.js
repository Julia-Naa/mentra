const { Router } = require("express");
const { asyncHandler } = require("../middleware/errorHandler");
const { requireAuth } = require("../middleware/auth");
const { uploadAvatar } = require("../middleware/upload");
const controller = require("../controllers/profile.controller");

const router = Router();

router.use(requireAuth);

router.get("/", asyncHandler(controller.getProfile));
router.patch("/", asyncHandler(controller.updateProfile));
router.patch("/password", asyncHandler(controller.updatePassword));
router.patch("/notification-settings", asyncHandler(controller.updateNotificationSettings));
router.post(
  "/avatar",
  (req, res, next) => {
    uploadAvatar.single("avatar")(req, res, (err) => {
      if (err) return res.status(400).json({ error: err.message || "Upload failed" });
      next();
    });
  },
  asyncHandler(controller.uploadAvatar)
);

module.exports = router;
