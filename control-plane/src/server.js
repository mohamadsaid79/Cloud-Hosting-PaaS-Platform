const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "control-plane",
    app: process.env.APP_NAME || "minipaas-platform"
  });
});

app.get("/api/apps", (req, res) => {
  res.json({ apps: [] });
});

app.post("/api/apps", (req, res) => {
  const { name, image } = req.body || {};

  if (!name) {
    return res.status(400).json({ error: "App name is required" });
  }

  return res.status(201).json({
    message: "App registered",
    app: {
      name,
      image: image || "unknown",
      status: "pending"
    }
  });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Control plane running on port ${port}`);
});
