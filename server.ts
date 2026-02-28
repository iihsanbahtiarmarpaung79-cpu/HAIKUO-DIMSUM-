import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import multer from "multer";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Configure Multer for file uploads
  const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      const uploadPath = path.join(__dirname, 'public/images');
      if (!fs.existsSync(uploadPath)) {
        fs.mkdirSync(uploadPath, { recursive: true });
      }
      cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      cb(null, 'menu-' + uniqueSuffix + path.extname(file.originalname));
    }
  });

  const upload = multer({ storage: storage });

  // API Route for admin login
  app.post("/api/login", (req, res) => {
    const { password } = req.body;
    if (password === "HAIKOUDIMSUMPETISAH1233") {
      res.json({ success: true });
    } else {
      res.status(401).json({ error: "Invalid password" });
    }
  });

  // API Route for getting menu
  app.get("/api/menu", (req, res) => {
    try {
      const menuPath = path.join(__dirname, "menu.json");
      if (!fs.existsSync(menuPath)) {
        // Initialize with default data if missing
        const defaultData = {
          signature: [],
          lobak: [],
          puff: []
        };
        fs.writeFileSync(menuPath, JSON.stringify(defaultData, null, 2));
      }
      
      const menuData = fs.readFileSync(menuPath, "utf-8");
      res.json(JSON.parse(menuData));
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to fetch menu" });
    }
  });

  // API Route for updating menu
  app.post("/api/menu", (req, res) => {
    try {
      const menuPath = path.join(__dirname, "menu.json");
      fs.writeFileSync(menuPath, JSON.stringify(req.body, null, 2));
      res.json({ success: true });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to update menu" });
    }
  });

  // API Route for deleting menu item
  app.delete("/api/menu/:category/:id", (req, res) => {
    try {
      const { category, id } = req.params;
      const menuPath = path.join(__dirname, "menu.json");
      
      if (!fs.existsSync(menuPath)) {
        return res.status(404).json({ error: "Menu not found" });
      }

      const menuData = JSON.parse(fs.readFileSync(menuPath, "utf-8"));
      
      if (!menuData[category]) {
        return res.status(400).json({ error: "Invalid category" });
      }

      menuData[category] = menuData[category].filter((item: any) => item.id !== parseInt(id));
      
      fs.writeFileSync(menuPath, JSON.stringify(menuData, null, 2));
      res.json({ success: true });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to delete item" });
    }
  });

  // API Route for getting orders
  app.get("/api/orders", (req, res) => {
    try {
      const ordersPath = path.join(__dirname, "orders.json");
      if (!fs.existsSync(ordersPath)) {
        fs.writeFileSync(ordersPath, JSON.stringify([], null, 2));
      }
      const ordersData = fs.readFileSync(ordersPath, "utf-8");
      res.json(JSON.parse(ordersData));
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to fetch orders" });
    }
  });

  // API Route for creating order
  app.post("/api/orders", (req, res) => {
    try {
      const ordersPath = path.join(__dirname, "orders.json");
      if (!fs.existsSync(ordersPath)) {
        fs.writeFileSync(ordersPath, JSON.stringify([], null, 2));
      }
      
      const orders = JSON.parse(fs.readFileSync(ordersPath, "utf-8"));
      const newOrder = {
        id: Date.now(),
        date: new Date().toISOString(),
        ...req.body
      };
      
      orders.unshift(newOrder); // Add to beginning
      fs.writeFileSync(ordersPath, JSON.stringify(orders, null, 2));
      
      res.json({ success: true, orderId: newOrder.id });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to create order" });
    }
  });

  // API Route for file upload
  app.post('/api/upload', upload.single('image'), (req, res) => {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    // Return the path relative to public
    const imagePath = `/images/${req.file.filename}`;
    res.json({ imagePath });
  });

  // Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    app.use(express.static(path.join(__dirname, "dist")));
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
