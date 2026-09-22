const { Router } = require("express");
const { asyncHandler } = require("../middleware/errorHandler");
const controller = require("../controllers/support.controller");

const router = Router();

// Public — no requireAuth. Contact Support/Contact Us is reachable from the
// logged-out landing page footer as well as from Settings, so anonymous
// visitors must be able to submit a ticket.
router.post("/", asyncHandler(controller.create));

module.exports = router;
