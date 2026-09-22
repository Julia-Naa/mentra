const { Router } = require("express");
const { asyncHandler } = require("../middleware/errorHandler");
const { requireAuth } = require("../middleware/auth");
const controller = require("../controllers/resources.controller");

const router = Router();

router.use(requireAuth);

router.get("/", asyncHandler(controller.list));
router.post("/", asyncHandler(controller.create));
router.delete("/:id", asyncHandler(controller.remove));
router.post("/:id/bookmark", asyncHandler(controller.bookmark));
router.delete("/:id/bookmark", asyncHandler(controller.unbookmark));

module.exports = router;
