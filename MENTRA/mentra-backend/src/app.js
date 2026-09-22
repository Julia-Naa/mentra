const path = require("path");
const express = require("express");
const cors = require("cors");
const { errorHandler } = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

app.get("/", (req, res) => {
  res.json({ message: "Mentra backend is running 🚀" });
});

app.use("/auth", require("./routes/auth.routes"));
app.use("/appointments", require("./routes/appointments.routes"));
app.use("/availability", require("./routes/availability.routes"));
app.use("/messages", require("./routes/messages.routes"));
app.use("/moods", require("./routes/moods.routes"));
app.use("/notifications", require("./routes/notifications.routes"));
app.use("/resources", require("./routes/resources.routes"));
app.use("/profile", require("./routes/profile.routes"));
app.use("/therapists", require("./routes/therapists.routes"));
app.use("/students", require("./routes/students.routes"));
app.use("/support", require("./routes/support.routes"));
app.use("/admin", require("./routes/admin.routes"));

app.use((req, res) => res.status(404).json({ error: "Not found" }));
app.use(errorHandler);

module.exports = app;
