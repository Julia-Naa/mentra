const { Router } = require("express");
const { asyncHandler } = require("../middleware/errorHandler");
const { requireAuth } = require("../middleware/auth");
const controller = require("../controllers/students.controller");

const router = Router();

router.use(requireAuth);

router.get("/", asyncHandler(controller.list));
router.get("/:id", asyncHandler(controller.getOne));

module.exports = router;
