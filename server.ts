import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON Body parsing
  app.use(express.json());

  // Mock-login credentials endpoint
  app.post("/api/login", (req, res) => {
    const { email, password } = req.body;

    // Direct validation of credentials
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      });
    }

    if (email === "admin@netflix.com" && password === "123456") {
      return res.json({
        success: true,
        message: "Login Successful"
      });
    } else {
      return res.status(401).json({
        success: false,
        message: "Invalid Email or Password"
      });
    }
  });

  // Vite middleware configuration for serving the SPA
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    // Serve static compiled UI assets
    app.use(express.static(distPath));
    // SPA fallback: Route all unmatched paths to the browser index.html
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running in ${process.env.NODE_ENV || "development"} mode on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start the Express full-stack server:", err);
  process.exit(1);
});
