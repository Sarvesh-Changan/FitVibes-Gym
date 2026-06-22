import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Crucial: set body limit to 50mb to allow uploading base64 raw images
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  // API endpoint for resetting defaults
  app.post("/api/save-defaults", (req, res) => {
    try {
      const { beforeImage, afterImage } = req.body;
      
      // Read the current file content of src/rohan_images.ts or write it brand new
      const fileContent = `// Stored defaults for Rohan Patil's physical transformation images
export const ROHAN_BEFORE_BASE64: string | null = ${beforeImage ? JSON.stringify(beforeImage) : "null"};
export const ROHAN_AFTER_BASE64: string | null = ${afterImage ? JSON.stringify(afterImage) : "null"};
`;

      const filePath = path.join(process.cwd(), "src", "rohan_images.ts");
      fs.writeFileSync(filePath, fileContent, "utf8");

      console.log("Successfully saved Rohan Patil's photos permanently as default images inside src/rohan_images.ts!");
      res.json({ success: true, message: "Saved perfectly!" });
    } catch (err: any) {
      console.error("Failed to save to codebase disk:", err);
      res.status(500).json({ error: err.message || "Failed to write code file" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
