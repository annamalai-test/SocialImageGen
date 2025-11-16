import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import sharp from "sharp";
import { storage } from "./storage";
import { exportRequestSchema } from "@shared/schema";

const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Upload image endpoint
  app.post("/api/upload", upload.single("image"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No image file uploaded" });
      }

      const processedImage = await sharp(req.file.buffer)
        .resize(2000, 2000, {
          fit: 'inside',
          withoutEnlargement: true,
        })
        .png({ quality: 90 })
        .toBuffer();

      const filename = `${Date.now()}-${req.file.originalname.replace(/\.[^/.]+$/, '')}.png`;
      const url = await storage.saveUploadedImage(processedImage, filename);
      
      res.json({ url, filename });
    } catch (error) {
      console.error("Upload error:", error);
      res.status(500).json({ error: "Failed to upload image" });
    }
  });

  // Serve uploaded images
  app.get("/uploads/:filename", async (req, res) => {
    try {
      const imageData = await storage.getUploadedImage(req.params.filename);
      
      if (!imageData) {
        return res.status(404).json({ error: "Image not found" });
      }

      res.contentType("image/png");
      res.send(imageData);
    } catch (error) {
      console.error("Error serving image:", error);
      res.status(500).json({ error: "Failed to serve image" });
    }
  });

  // Export/generate image endpoint
  app.post("/api/export", async (req, res) => {
    try {
      const validatedData = exportRequestSchema.parse(req.body);
      const { width, height, format, quality, canvasData } = validatedData;

      const canvasImage = Buffer.from(
        canvasData.replace(/^data:image\/\w+;base64,/, ''),
        'base64'
      );

      let processedImage = sharp(canvasImage).resize(width, height, {
        fit: 'fill',
      });

      if (format === 'jpg') {
        processedImage = processedImage.jpeg({ quality });
      } else {
        processedImage = processedImage.png({ quality });
      }

      const outputBuffer = await processedImage.toBuffer();
      const filename = `export-${Date.now()}.${format}`;
      await storage.saveUploadedImage(outputBuffer, filename);

      res.json({
        success: true,
        url: `/uploads/${filename}`,
        filename,
      });
    } catch (error) {
      console.error("Export error:", error);
      res.status(400).json({ error: "Invalid export request" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
